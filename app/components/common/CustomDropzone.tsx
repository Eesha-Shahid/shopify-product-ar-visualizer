import { useState, useCallback } from "react";

import { 
  DropZone, 
  InlineStack, 
  Box, 
  BlockStack, 
  Text 
} from "@shopify/polaris";

import { CustomInlineError } from "app/components";
import { AcceptedFileType } from "app/constants/enums";
import { isFileFormatValid } from "app/utils";
import { extensionToMime } from "app/constants";

// Types
import type { DropZoneFileType } from "@shopify/polaris/build/ts/src/components/DropZone";

// Styles
import 'app/styles/common.css'

type CustomDropZoneProps = {
  label?: string;
  title?: string;
  subtitle?: string;
  value?: File | string;
  acceptedTypes: AcceptedFileType[];
  onChange?: (files: File[] | File | null) => void;
  error?: string;
};

const CustomDropZone = ({
  label,
  title,
  subtitle,
  acceptedTypes,
  onChange,
  value,
  error
}: CustomDropZoneProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [internalError, setInternalError] = useState<string | null>(null);
  const fileType = (acceptedTypes.includes(AcceptedFileType.JPEG) || acceptedTypes.includes( AcceptedFileType.PNG))? 'image' : 'file'

  const handleDropZoneDrop = useCallback(
    (_dropFiles: File[], acceptedFiles: File[], _rejectedFiles: File[]) => {
      if (!acceptedFiles.length) return;
      const selected = acceptedFiles[0] || null;
      if (!isFileFormatValid(acceptedTypes, selected)) {
        setFile(null);
        setInternalError(`Invalid file format`);
        setTimeout(() => setInternalError(null), 3000);
        onChange?.(null)
      } else if (selected) {
        setFile(selected);
        onChange?.(selected);
      }
    },
    [onChange, acceptedTypes]
  );


  const renderThumbnailImage = (item: File | string | null) => {
    if (!item) return null;

    let isValidType: boolean = false;
    let src: File | string | null = null;
    let filename: string | null = null;
    
    if (typeof item === 'object') {
      isValidType = fileType === 'image' 
        ? acceptedTypes.includes(item?.type as AcceptedFileType) 
        : item?.type === ''
      src = window.URL.createObjectURL(item as File)
      const tempName = (item as File).name;
      if (tempName.endsWith('.glb') || tempName.endsWith('.gltf') || tempName.endsWith('.usdz')) {
        filename = tempName
      }
    }

    else if (typeof item === 'string') {
      src = item;
      const extension = item.split('.').pop()?.split(/\#|\?/)[0].toLowerCase();
      const mimeType = extensionToMime[extension as keyof typeof extensionToMime];
      isValidType = mimeType ? acceptedTypes.includes(mimeType) : false;
      if (item.endsWith('.glb') || item.endsWith('.gltf') || item.endsWith('.usdz')) {
        filename = item.split('/').pop() as string
      }  
    }

    if (!isValidType) return null;

    if (filename) {
      return (
        <Box paddingBlock={'400'} paddingInline={'400'}>
          <BlockStack gap={'300'} align="center">
            <img
              src="https://img.icons8.com/?size=100&id=wNxEqErpHetl&format=png&color=000000"
              style={{ width: '100%', maxHeight: '100px', objectFit: 'contain', display: 'block' }}
            />
            <Text as='dd' variant='bodyMd' alignment='center'>{filename}</Text>
          </BlockStack>
        </Box>
      )
    }

    return (
      <InlineStack key={file && file.name} align="center" blockAlign="center">
        <div style={{ width: '100%' }}>
          <Box
            minHeight="100px"
            maxWidth="100%"
            overflowX="hidden"
            overflowY="hidden"
          >
            <img
              src={src as string}
              style={{ width: '100%', maxHeight: '200px', objectFit: 'contain', display: 'block' }}
            />
          </Box>
        </div>
      </InlineStack>
    );
  };

  return (
    <BlockStack gap='300'>
      <DropZone
          type={fileType as DropZoneFileType}
          label={label ?? undefined}
          onDrop={handleDropZoneDrop}
          dropOnPage
          outline
          overlay
          error={Boolean(internalError)}
        >
          {value
            ? renderThumbnailImage(value as string | null)
            : file
              ? renderThumbnailImage(file)
              : <DropZone.FileUpload actionTitle={title} actionHint={subtitle} />
          }
        </DropZone>
      <CustomInlineError error={internalError ?? error}/>
    </BlockStack>
  );
}

export default CustomDropZone;