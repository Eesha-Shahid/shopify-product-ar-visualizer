import {
  StatusType,
  ToneValue,
  ButtonVariant,
  IconType,
} from "app/constants/enums";
import { useCallback, useEffect, useMemo, useState } from "react";
import { HttpError } from "app/utils/error";
import { CollectionVisualiserForm, PageLayout } from "app/components";
import {
  redirect,
  useLoaderData,
  useNavigate,
  useNavigation,
  useSubmit,
  useActionData,
  useBlocker,
} from "react-router";
import {
  getProductVisualisers,
  deleteCollectionVisualiserbyProductVisualiserID,
  getCollectionVisualiser,
  updateCollectionVisualiser,
} from "app/api";
import {
  getAllPages,
  getConnectedPages,
  updateConnectedPages,
  PageItem,
} from "app/api/page-settings.server";
import {
  CollectionVisualiserFormState,
  CollectionVisualiserState,
} from "app/components/collection-visualiser/types";
import { CollectionVisualiserSchema } from "app/definitions/validators/collection-visualiser";
import { prepareFailedResponse, resolveAll } from "app/utils";

// Types
import type {
  ActionFunction,
  LoaderFunction,
  LoaderFunctionArgs,
} from "react-router";
import type { ICollectionVisualiser, IProductVisualiser } from "app/models";
import { authenticate } from "app/shopify.server";

export const loader: LoaderFunction = async ({
  params,
  request,
}: LoaderFunctionArgs) => {
  try {
    const { session, admin } = await authenticate.admin(request);
    const { id } = params;
    const numericId = Number(id);
    const [collectionVisualiser, productVisualisers, pages, connectedPages] =
      await resolveAll([
        getCollectionVisualiser(session.shop, numericId),
        getProductVisualisers(session.shop),
        getAllPages(admin, session.shop, numericId),
        getConnectedPages(admin, session.shop, numericId),
      ]);
    return {
      collectionVisualiser: collectionVisualiser.data,
      productVisualisers: productVisualisers.data,
      pages: pages.data,
      connectedPages: connectedPages.data,
    };
  } catch (error) {
    return prepareFailedResponse(
      error,
      "Failed to Fetch Collection Visualiser Data",
    );
  }
};

export const action: ActionFunction = async ({ request, params }) => {
  const { session } = await authenticate.admin(request);
  const { id } = params;
  const numericId = Number(id);

  const formData = Object.fromEntries(await request.formData());
  try {
    if (!id) {
      throw new HttpError("Missing Visualiser ID", 400);
    }

    switch (formData.formAction) {
      case "delete": {
        const [deleteResponse] = await resolveAll([
          deleteCollectionVisualiserbyProductVisualiserID(
            session.shop,
            numericId,
          ),
        ]);
        if (deleteResponse.error) throw new Error(deleteResponse.error);
        return redirect("/app/collection-visualisers");
      }

      default: {
        // Updating visualiser
        const [visualiserResponse] = await resolveAll([
          updateCollectionVisualiser(
            {
              id: Number(id),
              shop: session.shop,
              name: formData.name as string,
              status: formData.status as StatusType,
            },
            JSON.parse(formData.previousVisualisers as string) as number[],
            JSON.parse(formData.updatedVisualisers as string) as number[],
          ),
        ]);
        if (visualiserResponse.error) throw new Error(visualiserResponse.error);

        // Updating connected pages
        const selectedItems = formData.connectedPages
          ? (JSON.parse(formData.connectedPages as string) as PageItem[])
          : [];
        const [connectedPageResponse] = await resolveAll([
          updateConnectedPages(
            session.shop,
            numericId,
            selectedItems as PageItem[],
          ),
        ]);
        if (connectedPageResponse.error)
          throw new Error(connectedPageResponse.error);
        return { success: true, message: visualiserResponse?.message };
      }
    }
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    switch (formData.formAction) {
      case "delete":
        return prepareFailedResponse(
          error,
          "Failed to Delete Collction Visualiser",
        );
      default:
        return prepareFailedResponse(
          error,
          "Failed to Update Collction Visualiser",
        );
    }
  }
};

export default function CollectionVisualiser() {
  const submit = useSubmit();
  const navigation = useNavigation();
  const navigate = useNavigate();
  const isSubmitting = navigation.state === "submitting";
  const isSaving =
    isSubmitting && navigation.formData?.get("formAction") === "save";
  const isDeleting =
    isSubmitting && navigation.formData?.get("formAction") === "delete";

  const actionData = useActionData();
  const { collectionVisualiser, productVisualisers, pages, connectedPages } =
    useLoaderData<{
      collectionVisualiser: ICollectionVisualiser;
      productVisualisers: IProductVisualiser[];
      pages: PageItem[];
      connectedPages: PageItem[];
    }>();

  const [editedData, setEditedData] =
    useState<CollectionVisualiserFormState | null>(
      collectionVisualiser
        ? {
            ...collectionVisualiser,
            visualisers:
              productVisualisers.map((visualiser) => ({
                ...visualiser,
                title: visualiser.name,
                url: visualiser.thumbnailFile?.url as string,
                variants: visualiser.variants.map((variant) => ({
                  ...variant,
                  iconType: variant.iconFile?.url
                    ? IconType.UploadImage
                    : IconType.SelectColour,
                })),
              })) ?? [],
            connectedVisualisers: collectionVisualiser.productVisualisers.map(
              (visualiser) =>
                (visualiser as unknown as { productVisualiserId: number })
                  .productVisualiserId,
            ),
            pages:
              pages.map((page) => ({
                ...page,
                status: page.type,
              })) ?? [],
            connectedPages: connectedPages.map((product) => product.id),
          }
        : null,
    );

  const [state, setState] = useState<CollectionVisualiserState>({
    initialData: editedData,
    validation: null,
    modalVisibility: false,
    bannerState: {
      content: null,
      visible: false,
    },
    isDirty: false,
    leaveDirty: false,
  });

  const isDirty = useMemo(
    () => JSON.stringify(editedData) !== JSON.stringify(state.initialData),
    [editedData, state.initialData],
  );

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      isDirty && currentLocation.pathname !== nextLocation.pathname,
  );

  useEffect(() => {
    if (blocker.state === "blocked") {
      const openBtn = document.getElementById("open-unsaved-modal") as HTMLButtonElement | null;
      openBtn?.click();
    }
  }, [blocker.state]);

  const handleChange = useCallback(
    (value: unknown, fieldName: keyof CollectionVisualiserState | string) => {
      if (fieldName.includes(".")) {
        const [parent, child] = fieldName.split(".") as [
          keyof CollectionVisualiserState,
          string,
        ];
        setState((prev) => ({
          ...prev,
          [parent]: {
            ...(prev[parent] as unknown as Record<string, unknown>),
            [child]: value,
          },
        }));
      } else {
        setState((prev) => ({ ...prev, [fieldName]: value }));
      }
    },
    [],
  );

  const handleSubmit = () => {
    const validation = CollectionVisualiserSchema.safeParse(editedData);
    if (!validation.success) {
      handleChange(validation, "validation");
      return;
    }

    if (!editedData) return;

    const { name, status, connectedVisualisers } = editedData;
    const formData = new FormData();
    formData.append("formAction", "save");
    formData.append("name", name);
    formData.append("status", status);
    formData.append("updatedVisualisers", JSON.stringify(connectedVisualisers));
    formData.append(
      "previousVisualisers",
      JSON.stringify(
        collectionVisualiser.productVisualisers.map(
          (item) => (item as unknown as { productVisualiserId: number }).productVisualiserId,
        ),
      ),
    );
    formData.append(
      "connectedPages",
      JSON.stringify(
        pages.filter((page) => editedData.connectedPages.includes(page.id)),
      ),
    );
    submit(formData, { method: "post", encType: "multipart/form-data" });
  };

  const handleDelete = () => {
    const formData = new FormData();
    formData.append("formAction", "delete");
    submit(formData, { method: "post", encType: "multipart/form-data" });
  };

  const handleDiscard = () => {
    navigate("/app/collection-visualisers");
  };

  const handleHide = () => {
    if (blocker.state === "blocked") blocker.reset();
  }

  useEffect(() => {
    if (actionData?.success) {
      shopify.toast.show(actionData.message, {
        duration: 3000,
      });
      setState((prev) => ({
        ...prev,
        initialData: editedData,
      }));
    } else if (actionData?.error) {
      shopify.toast.show(
        "Couldn’t save. Please fix the errors on the page and try again.",
        {
          duration: 3000,
          isError: true,
        },
      );
      handleChange(
        {
          content: actionData.error as string,
          visible: true,
        },
        "bannerState",
      );

      const timeout = setTimeout(() => {
        handleChange(
          {
            content: actionData.error as string,
            visible: true,
          },
          "bannerState",
        );
      }, 3000);

      return () => clearTimeout(timeout);
    }
  }, [actionData]);

  const actions = {
    primary: {
      content: "Save",
      accessibilityLabel: "Save action label",
      onClick: handleSubmit,
      loading: isSaving,
      disabled: !isDirty || isDeleting,
    },
    secondary: [
      {
        content: "Discard",
        accessibilityLabel: "Discard action label",
        onClick: () => handleDiscard(),
        disabled: isSaving || isDeleting || !isDirty,
      },
      {
        content: "Delete ",
        tone: ToneValue.Critical as "critical",
        accessibilityLabel: "Delete action label",
        onClick: () => {
          const openBtn = document.getElementById("open-delete-modal") as HTMLButtonElement | null;
          openBtn?.click();
        },
        loading: isDeleting,
        disabled: isSaving,
      },
    ],
  };

  if (!editedData) return null;

  return (
    <PageLayout
      title="3D & AR Collection Visualisers"
      showFooterPrimaryAction
      primaryAction={actions.primary}
      secondaryAction={actions.secondary}
    >
      <s-divider />
      <CollectionVisualiserForm
        data={editedData}
        setData={
          setEditedData as React.Dispatch<
            React.SetStateAction<CollectionVisualiserFormState>
          >
        }
        validation={state.validation}
        bannerState={state.bannerState}
        setBannerState={(value) => handleChange(value, "bannerState")}
        onBack={handleDiscard}
      />

      {/* Delete Modal */}
      <div style={{ display: "none" }}>
        <s-button
          id="open-delete-modal"
          commandFor="delete-modal"
          command="--show"
        />
      </div>
      <s-modal id="delete-modal" heading={`Delete Collection Visualiser`}>
        <s-text>{`Are you sure you want to delete this visualiser? This action cannot be undone.`}</s-text>
        <s-button
          slot="secondary-actions"
          commandFor="delete-modal"
          command="--hide"
        >
          Close
        </s-button>
        <s-button
          slot="primary-action"
          variant={ButtonVariant.Primary}
          tone={ToneValue.Critical}
          commandFor="delete-modal"
          command="--hide"
          onClick={() => handleDelete()}
        >
          Delete
        </s-button>
      </s-modal>

      {/* Unsaved Modal */}
      <div style={{ display: "none" }}>
        <s-button
          id="open-unsaved-modal"
          commandFor="unsaved-modal-settings"
          command="--show"
        />
      </div>
      <s-modal id="unsaved-modal-settings" heading="Unsaved Changes" onHide={handleHide}>
        <s-text>
          You have unsaved changes. If you leave now, your changes will be lost.
          Are you sure you want to continue without saving?
        </s-text>
        <s-button
          slot="secondary-actions"
          commandFor="unsaved-modal-settings"
          command="--hide"
          onClick={handleHide}>
          Cancel
        </s-button>
        <s-button
          slot="primary-action"
          tone={ToneValue.Critical}
          variant={ButtonVariant.Primary}
          commandFor="unsaved-modal-settings"
          command="--hide"
          onClick={() => {
            if (blocker.state === "blocked") {
              blocker.proceed();
            } else {
              handleDiscard();
            }
          }}
        >
          Leave
        </s-button>
      </s-modal>
    </PageLayout>
  );
}
