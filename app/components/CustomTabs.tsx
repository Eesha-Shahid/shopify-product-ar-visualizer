import type { TabProps} from "@shopify/polaris";
import { BlockStack, Tabs, Text } from "@shopify/polaris"

interface CustomTabsProps {
  title: string
  options: TabProps[];
  currentValue: string | number;
  onChange: (value: string | number) => void;
  children?: React.ReactNode
}

const CustomTabs = ({ title, options, currentValue, onChange, children }: CustomTabsProps) => {
  return (
    <BlockStack>
      <Text as="h1" variant="headingMd" fontWeight="regular">{title}</Text>
      <Tabs
        tabs={options}
        selected={options.findIndex(tab => tab.content === currentValue)}
        onSelect={(selectedTabIndex: number) => {
          if (typeof currentValue === 'string') {
            onChange(options[selectedTabIndex].content.toLowerCase())
          }
          else {
            onChange(selectedTabIndex)
          }
        }}
      >{children}
      </Tabs>
    </BlockStack>
  )
}

export default CustomTabs;