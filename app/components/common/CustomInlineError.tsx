import { ToneValue } from "app/constants/enums";
import { CustomInlineErrorProps } from "./types";

const CustomInlineError = ({ error }: CustomInlineErrorProps) => {
  if (!error) return null;
  return (
    <div style={{ display: 'flex', gap: '2px' }}>
      <s-icon tone={ToneValue.Critical} type="alert-circle"></s-icon>
      <s-text tone={ToneValue.Critical}>{error}</s-text>
    </div>
  );
};

export default CustomInlineError;
