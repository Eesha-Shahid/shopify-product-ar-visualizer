import { useState, useCallback } from "react";
import { AcceptedFileType, ToneValue } from "app/constants/enums";
import { isFileFormatValid } from "app/utils";
import { EXTENSION_TO_MIME, MIME_TO_EXTENSIONS } from "app/constants";
import { CustomDropZoneProps } from "./types";
import { CustomInlineError, Typography } from "..";

const CustomDropZone = ({
  id,
  label,
  required = false,
  acceptedTypes,
  onChange,
  value,
  error,
}: CustomDropZoneProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [internalError, setInternalError] = useState<string | null>(null);
  const fileType =
    acceptedTypes.includes(AcceptedFileType.JPEG) ||
    acceptedTypes.includes(AcceptedFileType.PNG) || 
    acceptedTypes.includes(AcceptedFileType.WEBP)
      ? "image"
      : "file";

  const handleDropZoneDrop = useCallback(
    (event: any) => {
      const acceptedFiles = event.currentTarget?.files || [];
      if (!acceptedFiles.length) return;
      const selected = acceptedFiles[0] || null;
      if (!isFileFormatValid(acceptedTypes, selected)) {
        setFile(null);
        setInternalError(`Invalid file format`);
        setTimeout(() => setInternalError(null), 3000);
        onChange?.(null);
      } else if (selected) {
        setFile(selected);
        onChange?.(selected);
      }
    },
    [onChange, acceptedTypes],
  );

  const handleRemove = useCallback(
    () => {
      setFile(null);
      onChange?.(null);
    },
    [onChange],
  );

  const renderThumbnailImage = (item: File | string | null) => {
    if (!item) return null;

    let isValidType: boolean = false;
    let src: File | string | null = null;
    let filename: string | null = null;

    if (typeof item === "object") {
      isValidType =
        fileType === "image"
          ? acceptedTypes.includes(item?.type as AcceptedFileType)
          : item?.type === "";
      src = window.URL.createObjectURL(item as File);
      const tempName = (item as File).name;
      if (
        tempName.endsWith(".glb") ||
        tempName.endsWith(".gltf") ||
        tempName.endsWith(".usdz")
      ) {
        filename = tempName;
      }
    } else if (typeof item === "string") {
      src = item;
      const extension = item.split(".").pop()?.split(/\#|\?/)[0].toLowerCase();
      const mimeType =
        EXTENSION_TO_MIME[extension as keyof typeof EXTENSION_TO_MIME];
      isValidType = mimeType ? acceptedTypes.includes(mimeType) : false;
      if (
        item.endsWith(".glb") ||
        item.endsWith(".gltf") ||
        item.endsWith(".usdz")
      ) {
        filename = item.split("/").pop() as string;
      }
    }

    if (!isValidType) return null;

    if (filename) {
      return (
        <s-box paddingBlock="base" paddingInline="base">
          <s-stack gap="base" alignItems="center">
            <img
              src="https://img.icons8.com/?size=100&id=wNxEqErpHetl&format=png&color=000000"
              style={{
                width: "100%",
                maxHeight: "100px",
                objectFit: "contain",
                display: "block",
              }}
            />
            <s-text>{filename}</s-text>
          </s-stack>
        </s-box>
      );
    }

    return (
      <s-stack justifyContent="center" alignItems="center">
        <div style={{ width: "100%" }}>
          <s-box minBlockSize="100px" minInlineSize="100%" overflow="hidden">
            <img
              src={src as string}
              style={{
                width: "100%",
                maxHeight: "180px",
                objectFit: "contain",
                display: "block",
              }}
            />
          </s-box>
        </div>
      </s-stack>
    );
  };

  const hasValue = value || file;

  return (
    <s-stack gap="small">
      {label && (
        <s-stack direction="inline">
          <Typography type="heading" text={label} size="sm" />
          {required && (
            <Typography
              type="heading"
              text="*"
              size="sm"
              tone={ToneValue.Critical}
              style={{ marginLeft: "0.2rem" }}
            />
          )}
        </s-stack>
      )}
      <div style={{ position: "relative" }}>
        <s-drop-zone
          accept={acceptedTypes
            .flatMap((type) => MIME_TO_EXTENSIONS[type] ?? [])
            .map((ext) => `.${ext}`)
            .join(", ")}
          onChange={handleDropZoneDrop}
        >
          {value
            ? renderThumbnailImage(value as string | null)
            : file && renderThumbnailImage(file)}
        </s-drop-zone>
        {hasValue && (
          <div
            style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              cursor: "pointer",
              zIndex: 10,
            }}
          >
            <s-button
              type="button"
              variant="tertiary"
              tone="critical"
              onClick={() => handleRemove()}
            >
              <s-icon type="delete" color="base" />
            </s-button>
          </div>
        )}
      </div>
      <CustomInlineError error={internalError ?? error} />
    </s-stack>
  );
};

export default CustomDropZone;
