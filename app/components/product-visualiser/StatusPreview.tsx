import { Card, Select } from "@shopify/polaris";
import type { StatusType } from "app/constants/enums"
import { capitalize } from "app/utils";

export interface StatusProps {
  options: Exclude<StatusType, 'disabled'>[];
  currentValue: StatusType;
  onChange: (value: string) => void
}

export const StatusPreview = ({ options, currentValue, onChange }: StatusProps) => {
  return (
    <Card roundedAbove="sm">
      <Select
        label="Status"
        options={options.map((option) => ({ label: capitalize(option), value: option }))}
        onChange={(value) => onChange(value)}
        value={currentValue}
      />
    </Card>
  )
}