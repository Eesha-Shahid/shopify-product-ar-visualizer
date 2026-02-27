import { useEffect, useState } from "react";
import {
  Footer,
  ModelViewer,
  Typography,
  VariantSelector,
} from "app/components";
import { getFileUrl } from "app/utils";
import { IconType, ImperialUnit, MetricUnit } from "app/constants/enums";
import type { IVariant } from "app/models";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        src?: string;
        alt?: string;
        ar?: boolean;
        "auto-rotate"?: boolean | string;
        "camera-controls"?: boolean | string;
        loading?: string;
        reveal?: string;
        "environment-image"?: string;
        "shadow-intensity"?: string | number;
        "camera-orbit"?: string;
        "min-camera-orbit"?: string;
        "max-camera-orbit"?: string;
      };
    }
  }
}

export const VariantPreview = ({
  variants,
  currentUnit,
}: {
  variants: (IVariant & { iconType: IconType })[];
  currentUnit: {
    metric: MetricUnit;
    imperial: ImperialUnit;
    decimal?: 0 | 1 | 2 | 3;
  };
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedVariant = variants[selectedIndex];

  useEffect(() => {
    if (variants.length === 0) {
      setSelectedIndex(0);
    } else if (selectedIndex >= variants.length) {
      setSelectedIndex(1);
    }
  }, [variants, selectedIndex]);

  const EmptyState = () => (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#f0f0f0",
        borderRadius: "1rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#666",
      }}
    >
      No variants available!
    </div>
  );

  return (
    <s-section padding="base">
      <s-stack gap="small" paddingBlock="small" paddingInlineStart="small">
        <Typography type="heading" text="Preview" size="base" />
        <s-divider />
        {!variants || variants.length === 0 || !selectedVariant ? (
          <EmptyState />
        ) : (
          <s-stack gap="large" padding="small">
            {variants && (
              <VariantSelector
                options={variants.map((v, index) => ({
                  label: v.name.trim() !== "" ? v.name : "Unknown",
                  value: index,
                  colour:
                    v.iconType === IconType.SelectColour ? v.iconColour : null,
                  image:
                    v.iconType === IconType.UploadImage
                      ? (getFileUrl(v.iconFile) ?? null)
                      : null,
                }))}
                selected={selectedIndex}
                disabled={variants.length === 0}
                onChange={(value: number) => setSelectedIndex(value)}
              />
            )}
            {selectedVariant && (
              <ModelViewer
                title={selectedVariant.name}
                source={
                  !selectedVariant.glbFile
                    ? null
                    : (getFileUrl(selectedVariant.glbFile) as string)
                }
                currentUnit={currentUnit}
              />
            )}
          </s-stack>
        )}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Footer />
        </div>
      </s-stack>
    </s-section>
  );
};
