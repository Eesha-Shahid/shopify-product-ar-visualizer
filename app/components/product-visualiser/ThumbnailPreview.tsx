import { Card } from "@shopify/polaris"
import type { AcceptedFileType } from "app/constants/enums";
import { CustomDropZone } from "app/components";

export interface ThumbnailPreviewProps {
  acceptedTypes: AcceptedFileType[];
  value?: string;
  onChange: (files: File[] | File | null) => void;
  error?: string;
}

export const ThumbnailPreview = ({ acceptedTypes, value, onChange, error }: ThumbnailPreviewProps) => {
  return (
    <Card padding={'600'} roundedAbove="sm">
      <CustomDropZone
        label="Thumbnail Image"
        title="Upload New"
        subtitle="Select Existing or Drop an Image to Upload"
        error={error}
        acceptedTypes={acceptedTypes}
        value={value}
        onChange={(files: any) => {
          if (files instanceof File) {
            onChange(files)
          } else {
            onChange(null)
          }
        }}
      />
    </Card>
  )
}