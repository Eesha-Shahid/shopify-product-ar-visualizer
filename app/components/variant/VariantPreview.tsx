import { useEffect, useState } from "react";
import { BlockStack, Card, Divider, Text } from "@shopify/polaris"
import { Footer, ModelViewer, VariantSelector } from "app/components";
import { getFileUrl } from "app/utils";
import type { ImperialUnit, MetricUnit } from "app/constants/enums";
import type { IVariant } from "app/models"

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
  variants: IVariant[], 
  currentUnit: {
    metric: MetricUnit;
    imperial: ImperialUnit;
    decimal?: 0 | 1 | 2 | 3;
  } 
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
        width: '100%', 
        height: '100%', 
        backgroundColor: '#f0f0f0',
        borderRadius: '1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#666'
      }}
    >
      No variants available!
    </div>
  )

  return (
    <Card padding="800" roundedAbove="sm">
      <BlockStack align="center" gap='400'>
        <Text as="h1" variant="headingMd" fontWeight="regular">
          Preview
        </Text>
        <Divider />
        {!variants || variants.length === 0 || !selectedVariant
          ? <EmptyState />
          :
          <>
            {variants && 
              <VariantSelector
                options={variants.map((v, index) => ({
                  label: v.name.trim() !== "" ? v.name : `Unknown [${index}]`,
                  value: index,
                  colour: v.iconFile?.url ? null : v.iconColour
                }))}
                selected={selectedIndex}
                disabled={variants.length === 0}
                onChange={(value: number) => setSelectedIndex(value)}
              />
            }
            {selectedVariant && 
              <ModelViewer 
                title={selectedVariant.name} 
                source={!selectedVariant.glbFile 
                  ? null 
                  : getFileUrl(selectedVariant.glbFile) as string
                } 
                currentUnit={currentUnit}
              />
            }
          </>
        }
        <Footer/>
      </BlockStack>
    </Card>
  );
};