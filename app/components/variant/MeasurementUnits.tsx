import { BlockStack, Card, FormLayout, Text } from "@shopify/polaris"
import { imperialLabels, metricLabels } from "app/constants"
import { CustomTabs } from "app/components";

export interface MeasurementUnitsProps {
  value: {
    metric: string;
    imperial: string;
  };
  onChange: {
    metric: (value: string | number) => void;
    imperial: (value: string | number) => void;
  }
}

export const MeasurementUnits = ({ value, onChange }: MeasurementUnitsProps) => {
  return (
    <BlockStack gap="500">
      <Text as="h2" variant="headingLg" fontWeight="medium">
        Measurement Units
      </Text>
      <Card padding={'800'} roundedAbove="sm">
        <FormLayout.Group>
          <CustomTabs
            title="Metric Units"
            options={Object.keys(metricLabels).map((unit, i) => ({
              id: String(i + 1),
              content: unit,
              accessibilityLabel: metricLabels[unit as keyof typeof metricLabels],
            }))}
            currentValue={value?.metric.toUpperCase() as string}
            onChange={(value) => onChange.metric(value)}
          />
          <CustomTabs
            title="Imperial Units"
            options={Object.keys(imperialLabels).map((unit, i) => ({
              id: String(i + 1),
              content: unit,
              accessibilityLabel: imperialLabels[unit as keyof typeof imperialLabels],
            }))}
            currentValue={value?.imperial.toUpperCase() as string}
            onChange={(value) => onChange.imperial(value)}
          />
        </FormLayout.Group>
      </Card>
    </BlockStack>
  )
}