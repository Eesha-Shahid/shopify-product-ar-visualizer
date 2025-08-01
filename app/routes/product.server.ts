import { redirect } from "@remix-run/node";
import { resourceTypeMap, mimeTypesMap, contentTypeMap } from "app/constants";
import { FileUploadStatus, type FileUploadType } from "app/constants/enums";
import { authenticate } from "app/shopify.server";

export async function stagedUploadsCreate(admin: any, file: { name: any; type: any; size: any; }, input: { resourceType: string; mimeType: string }) {
  const STAGED_UPLOADS_CREATE = `mutation stagedUploadsCreate($input: [StagedUploadInput!]!) {
    stagedUploadsCreate(input: $input) {
      stagedTargets {
        url
        resourceUrl
        parameters {
          name
          value
        }
      }
      userErrors {
        field
        message
      }
    }
  }`;

  try {
    const response = await admin.graphql(STAGED_UPLOADS_CREATE, {
      variables: {
        input: [
          {
            filename: file.name,
            fileSize: file.size.toString(),
            mimeType: input.mimeType,
            httpMethod: "POST",
            resource: input.resourceType,
          },
        ],
      },
    });

    const responseJson = await response.json();
    const { stagedUploadsCreate } = responseJson?.data;

    if (stagedUploadsCreate.userErrors.length > 0) {
      throw new Error(
        stagedUploadsCreate.userErrors
          .map((e: any) => `${e.field}: ${e.message}`)
          .join(", ")
      );
    }

    return Response.json(stagedUploadsCreate.stagedTargets[0]);
  } catch (error: any) {
    throw new Error(error.message || "Some error occurred in staged uploads create");
  }
}

export async function fileUpload(
  target: { parameters: { name: string, value: string }[], resourceUrl: string, url: string },
  file: File
) {
  const { url, parameters } = target;
  const form = new FormData();

  parameters.forEach(({ name, value }) => {
    form.append(name, value);
  });
  form.append("file", file);

  try {
    const response = await fetch(url, {
      method: "POST",
      body: form
    });

    if (!response.ok) {
      throw new Error(`Upload failed with status ${response.status}`);
    }
  } catch (uploadError: any) {
    throw new Error(uploadError.message || "Upload to Shopify failed");
  }
}

export async function fileCreate(admin: any, resourceUrl: string, alt: string, contentType: string) {
  const FILE_CREATE = `mutation fileCreate($files: [FileCreateInput!]!) {
    fileCreate(files: $files) {
      files {
        id
        fileStatus
        alt
        createdAt
        ... on MediaImage {
          id
        }
        ... on GenericFile {
          id
        }
      }
      userErrors {
        field
        message
      }
    }
  }`;

  try {
    const response = await admin.graphql(FILE_CREATE, {
      variables: {
        files: {
          alt: alt,
          contentType: contentType,
          originalSource: resourceUrl,
        },
      }
    });

    const responseJson = await response.json();
    const { fileCreate } = responseJson?.data;

    if (fileCreate.userErrors.length > 0) {
      throw new Error(
        fileCreate.userErrors
          .map((e: any) => `${e.field}: ${e.message}`)
          .join(", ")
      );
    }

    return Response.json(fileCreate.files[0]);
  } catch (error: any) {
    throw new Error(error.message || "Failed to create file");
  }
}


export async function fetchFile(
  admin: any,
  fileID: string,
  field: 'url' | 'status'
) {
  if (!fileID) {
    return Response.json({ error: "Missing file ID" }, { status: 400 });
  }

  try {
    const response = await admin.graphql(
      `query GetFile {
        node(id: "${fileID}") {
          ... on MediaImage {
            id
            status
            image {
              url
            }
          }
          ... on Model3d {
            id
            status
            originalSource {
              url
            }
          } 
        }
      }`
    );

    const fileData = await response.json();
    const node = fileData?.data?.node;

    if (!node) {
      return Response.json({ error: "File node not found" })
    }

    if (field === 'url') {
      const url = node.image?.url || node.originalSource?.url;
      return Response.json({ url });
    } else if (field === 'status') {
      const status = node.status || node.preview?.status;
      return Response.json({ status });
    } else {
      return Response.json({ error: "Invalid field requested" }, { status: 400 });
    }

  } catch (error: any) {
    throw new Error(error.message || "Failed to fetch file");
  }
}

export async function fileStatusPoll(
  admin: any,
  fileId: string,
  interval: number = 1000,
  maxAttempts: number = 30
): Promise<any> {
  let attempts = 0;
  console.log("Checking file status...")
  while (attempts < maxAttempts) {
    const fileObj = await (await fetchFile(admin, fileId, 'status')).json();
    const { status } = fileObj;
    console.log("Status: ", status)
    if (status === FileUploadStatus.READY) {
      return status;
    }

    await new Promise((resolve) => setTimeout(resolve, interval));
    attempts++;
  }

  throw new Error('File did not become ready in time');
}

export async function uploadFIle(request: Request, file: File | null, alt: string, uploadType: FileUploadType) {
  const { admin } = await authenticate.admin(request);

  if (!admin) {
    return redirect("/app/auth");
  }

  if (file) {
    if (!(file instanceof File)) {
      return Response.json({ error: "Invalid file" })
    }
  }
  else {
    return Response.json({ error: "No file to upload" })
  }

  const config = {
    resourceType: resourceTypeMap[uploadType],
    mimeType: mimeTypesMap[uploadType],
    contentType: contentTypeMap[uploadType],
  };

  try {
    
    // Stage 1- Create staged upload target
    const stagedResponse = await stagedUploadsCreate(admin, file, { resourceType: config.resourceType, mimeType: config.mimeType });
    const target = await stagedResponse.json();

    // Stage 2 - Upload file to target URL      
    await fileUpload(target, file);

    // Stage 3 - Creates file asset for the staged target
    const fileResponse = await fileCreate(admin, target.resourceUrl, alt, config.contentType);
    const fileObj = await fileResponse.json();

    // Stage 4 - Wait for file to turn "UPLOADED" → "READY"
    await fileStatusPoll(admin, fileObj.id);

    // Stage 5 - Fetch the file url from Shopify
    const readyFileObj = await (await fetchFile(admin, fileObj.id, 'url')).json();
    console.log({ readyFileObj })
    const { url } = readyFileObj;

    return Response.json(url);
  } catch (error: any) {
    throw new Error(error.message || "Error uploading file")
  }
}