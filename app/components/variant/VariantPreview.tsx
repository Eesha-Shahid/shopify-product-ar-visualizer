import { BlockStack, Card, Divider, EmptyState, Text } from "@shopify/polaris"
import { useEffect, useState } from "react";
import { Footer, ModelViewer, VariantSelector } from "..";
import type { ImperialUnit, MetricUnit } from "app/constants/enums";
import type { Variant } from "app/models"

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string;
        alt?: string;
        ar?: boolean;
        'auto-rotate'?: boolean | string;
        'camera-controls'?: boolean | string;
        loading?: string;
        reveal?: string;
        'environment-image'?: string;
        'shadow-intensity'?: string | number;
        'camera-orbit'?: string;
        'min-camera-orbit'?: string;
        'max-camera-orbit'?: string;
      };
    }
  }
}

export const VariantPreview = ({ variants, currentUnit }: { 
  variants: Variant[], 
  currentUnit: {
    metric: MetricUnit;
    imperial: ImperialUnit;
    decimal?: 0 | 1 | 2 | 3;
  } 
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emptyState, setEmptyState] = useState<React.ReactNode | undefined>(undefined);
  const selectedVariant = variants[selectedIndex];

  const glbUrl = selectedVariant?.glbFile
    ? typeof selectedVariant.glbFile === "string"
      ? selectedVariant.glbFile
      : window.URL.createObjectURL(selectedVariant.glbFile)
    : null;

  useEffect(() => {
    if (variants.length > 0 && glbUrl) {
      setEmptyState(undefined);
    } else {
      setEmptyState(
        <EmptyState
          heading="Nothing to preview"
          image="https://cdn.shopify.com/s/files/1/2376/3301/products/emptystate-files.png"
        />
      );
    }
  }, [glbUrl, variants]);

  const renderSelector = () => {
    return (
      <VariantSelector
        options={variants.map((v, index) => ({
          label: v.name.trim() !== "" ? v.name : `Unknown [${index}]`,
          value: index,
          colour: v.iconColour
        }))}
        selected={selectedIndex}
        disabled={variants.length === 0}
        onChange={(value: number) => setSelectedIndex(value)}
      />
      // <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
      //   <select
      //     value={selectedIndex}
      //     disabled={variants.length === 0}
      //     onChange={(e) => setSelectedIndex(Number(e.target.value))}
      //     style={{
      //       padding: "8px 12px",
      //       border: "none",
      //       borderRadius: "2rem",
      //       fontWeight: "bold",
      //       backgroundColor: "#b1dfe0",
      //       minWidth: "200px",
      //       maxWidth: "max-content",
      //     }}
      //   >
      //     {variants.length === 0 ? (
      //       <option selected disabled>No variants available</option>
      //     ) : (
      //       variants.map((variant, index) => (
      //         <option key={variant.id} value={index}>
      //           {variant.name.trim() !== ""  ? variant.name : `Unknown [${index}]`}
      //         </option>
      //       ))
      //     )}
      //   </select>
      // </div>
    )
  }

  return (
    <Card padding="800" roundedAbove="sm">
      <BlockStack align="center" gap='400'>
        <Text as="h1" variant="headingMd" fontWeight="regular">
          Preview
        </Text>
        <Divider />
        {renderSelector()}
        {emptyState}
        {/* {renderModel()} */}
        {selectedVariant && 
          <ModelViewer 
            title={selectedVariant.name} 
            source={selectedVariant.glbFile} 
            currentUnit={currentUnit}
          />
        }
        <Footer/>
      </BlockStack>
    </Card>
  );
};