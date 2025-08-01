import { DropZone, InlineStack, Box, ExceptionList, BlockStack, Button } from "@shopify/polaris";
import { useState, useCallback, useEffect } from "react";
import { InfoIcon, NoteIcon } from '@shopify/polaris-icons';
import { AcceptedFileType, ToneValue } from "app/constants/enums";
import type { DropZoneFileType } from "@shopify/polaris/build/ts/src/components/DropZone";

type CustomDropZoneProps = {
  label?: string;
  title?: string;
  subtitle?: string;
  value?: File | string;
  mode?: 'single' | 'multiple';
  acceptedTypes: AcceptedFileType[];
  onChange?: (files: File[] | File | null) => void;
  error?: string;
};

const CustomDropZone = ({
  label,
  title,
  subtitle,
  mode = 'single',
  acceptedTypes,
  onChange,
  value,
  error
}: CustomDropZoneProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const fileType = (acceptedTypes.includes(AcceptedFileType.JPEG) || acceptedTypes.includes( AcceptedFileType.PNG))? 'image' : 'file'

  useEffect(() => {
    if (value) {
      setFile(null)
    }
  }, [value])  

  const handleDropZoneDrop = useCallback(
    (_dropFiles: File[], acceptedFiles: File[], _rejectedFiles: File[]) => {
      if (mode === 'multiple') {
        setFiles((prev) => {
          const updated = [...prev, ...acceptedFiles];
          onChange?.(updated);
          return updated;
        });
      } else {
        const selected = acceptedFiles[0] || null;
        setFile(selected);
        onChange?.(selected);
      }
    },
    [mode, onChange]
  );

  const renderThumbnailImage = (file: File | null) => {
    const isValidType = acceptedTypes.includes(file?.type as AcceptedFileType);
    const src = value ? value : isValidType && file ? window.URL.createObjectURL(file) : NoteIcon;

    return (
      <InlineStack key={file && file.name} align="center" blockAlign="center">
        <div style={{ width: '100%' }}>
          <Box
            minHeight="100px"
            maxWidth="100%"
            overflowX="hidden"
            overflowY="hidden"
          >
            {isValidType || value ? (
              <img
                src={value && typeof value === 'string' ? value : src as string}
                alt={(file && file.name) ?? ""}
                style={{ width: '100%', maxHeight: '200px', objectFit: 'contain', display: 'block' }}
              />
            ) : src && (
              <InlineStack align="center" blockAlign="center">
                <Button
                  icon={src as string}
                  variant="monochromePlain"
                >
                  {(file && file.name) || undefined}
                </Button>
              </InlineStack>
            )}
          </Box>
        </div>
      </InlineStack>
    );
  };

  const fileUpload =
    (mode !== 'multiple' ? !file : !files.length) && (
      <DropZone.FileUpload actionTitle={title} actionHint={subtitle} />
    );

  const uploadedFiles =
    value ? (
      renderThumbnailImage(null)
    ) :
    mode !== "multiple" ? (
      file ? (
        renderThumbnailImage(file)
      ) : null
    ) : files.length > 0 ? (
      <Box>
        {files.map((item) => renderThumbnailImage(item))}
      </Box>
    ) : null;
  
  useEffect(() => {
    if (file) {
      console.log({ file })
    }
  }, [file])

  return (
    <BlockStack gap="200">
      <DropZone 
        type={fileType as DropZoneFileType}
        label={label ?? undefined} 
        onDrop={handleDropZoneDrop} 
        dropOnPage
      >
        { value  || file  ? uploadedFiles : fileUpload}
      </DropZone>

      {error && (
        <ExceptionList
          items={[
            {
              icon: InfoIcon,
              status: ToneValue.Critical,
              title: error,
            },
          ]}
        />
      )}
    </BlockStack>
  );
}

export default CustomDropZone;