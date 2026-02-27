import { useEffect, useState } from "react";

// import {
//   BlockStack,
//   Card,
//   Divider,
//   Text
// } from "@shopify/polaris";

import {
  // ARButton,
  Footer,
  Typography,
  VariantSelector,
  VisualiserCarousel,
} from "app/components";

// Types
import type { IProductVisualiser, IVariant } from "app/models";
import { IconType } from "app/constants/enums";
import { getFileUrl } from "app/utils";

type VisualiserPreviewProps = {
  visualisers: IProductVisualiser[];
};

type SelectorState = {
  index: number;
  variants: IVariant[];
  currentVariant: IVariant | null;
};

const VisualiserPreview = ({ visualisers }: VisualiserPreviewProps) => {
  const [selectorState, setSelectorState] = useState<SelectorState>({
    index: 0,
    variants: [],
    currentVariant: null,
  });

  useEffect(() => {
    if (visualisers.length === 0) {
      setSelectorState((prev) => ({
        ...prev,
        index: 0,
        variants: [],
        currentVariant: null,
      }));
    } else {
      const validIndex = Math.min(selectorState.index, visualisers.length - 1);
      setSelectorState((prev) => ({
        ...prev,
        index: validIndex,
        currentVariant:
          prev.currentVariant ?? prev.variants[validIndex] ?? null,
      }));
    }
  }, [visualisers]);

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
      No visualisers available!
    </div>
  );

  return (
    <s-section padding="base">
      <s-stack gap="large" paddingBlock="small" paddingInlineStart="small">
        <Typography type="heading" text="Preview" size="base" />
        <s-divider />
        {!visualisers || visualisers.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            {selectorState.variants && (
              <VariantSelector
                options={selectorState.variants.map((v, index) => ({
                  label: v.name.trim() !== "" ? v.name : "Unknown",
                  value: index,
                  colour: v.iconFile?.url ? null : v.iconColour,
                  image:
                    v.iconType === IconType.UploadImage
                      ? (getFileUrl(v.iconFile) ?? null)
                      : null,
                }))}
                selected={selectorState.index}
                disabled={selectorState?.variants.length === 0}
                onChange={(value: number) =>
                  setSelectorState((prev) => ({
                    ...prev,
                    index: Number(value),
                    currentVariant: selectorState.variants[Number(value)],
                  }))
                }
              />
            )}
            {visualisers && (
              <VisualiserCarousel
                visualisers={{
                  value: visualisers,
                  onChange: (id) => {
                    const found = visualisers.find(
                      (visualiser) => visualiser.id === id,
                    );
                    const newVariants = found?.variants ?? [];

                    setSelectorState({
                      index: 0,
                      variants: newVariants,
                      currentVariant: newVariants[0] ?? null,
                    });
                  },
                }}
                variant={selectorState.currentVariant}
              />
            )}
            {/* <ARButton source={"https://cdn.shopify.com/3d/models/3f0b3d2b0c403488/Duck_2_.glb"} /> */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Footer />
            </div>
          </>
        )}
      </s-stack>
    </s-section>
  );
};

export default VisualiserPreview;
