import { ExceptionList, Icon, InlineStack, Text } from "@shopify/polaris";
import { AlertCircleIcon } from "@shopify/polaris-icons";
import { ToneValue } from "app/constants/enums";


interface CustomInlineErrorProps {
  error?: string | null;
}

const CustomInlineError = ({ error, ...props }: CustomInlineErrorProps) => {
  if (!error) return null;
  return (
    <ExceptionList
      items={[
        {
          icon: AlertCircleIcon,
          status: ToneValue.Critical,
          title: error,
        },
      ]}
    />
  )
}

export default CustomInlineError;