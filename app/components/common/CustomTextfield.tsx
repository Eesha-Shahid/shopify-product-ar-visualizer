import { BlockStack, Card, TextField } from "@shopify/polaris";
import { CustomInlineError } from "app/components";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

interface CustomTextfieldProps {
  label: string;
  type?: 'text' | 'email' | 'number' | 'integer' | 'password' | 'search' | 'tel' | 'url' | 'date' | 'datetime-local' | 'month' | 'time' | 'week' | 'currency';
  autoComplete?: string;
  currentValue: string;
  onChange: (value: string) => void;
  error?: string;
  insideCard?: boolean;
  multiline?: number | undefined;
}

const CustomTextfield = ({
  label,
  type,
  autoComplete,
  currentValue,
  onChange,
  error,
  multiline,
  insideCard = false
}: CustomTextfieldProps) => {

  const renderTextfield = () => {
    if (type === "tel") {
      return (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label
            htmlFor={label.toLowerCase()}
            style={{
              marginBottom: "4px",
              fontWeight: 500
            }}
          >
            {label}
          </label>
          <BlockStack gap={'100'}>
            <PhoneInput
              id={label.toLowerCase()}
              international
              defaultCountry="SG"
              value={currentValue}
              onChange={(value) => onChange(value || "")}
              autoComplete={autoComplete || "off"}
            />
            <CustomInlineError error={error} />
          </BlockStack>
        </div>
      );
    }

    return (
      <TextField
        id={label.toLowerCase()}
        name={label.toLowerCase()}
        type={type || "text"}
        label={label}
        size="medium"
        value={currentValue}
        onChange={(value) => onChange(value)}
        autoComplete={autoComplete || "off"}
        multiline={multiline || false}
        error={error}
      />
    );
  };

  return (
    <>
      {insideCard ? (
        <Card padding="800" roundedAbove="sm">
          {renderTextfield()}
        </Card>
      ) : (
        renderTextfield()
      )}
      <style>
        {`
          .PhoneInputCountry, .PhoneInputInput {
            border: 1px solid rgb(138, 138, 138);
            padding: 0.5rem 0.75rem;
            border-radius: 8px;
          }

          .PhoneInputInput:focus {
            border-color: rgba(26, 26, 26, 1);
            outline: 0.125rem solid rgba(0, 91, 211, 1);
            outline-offset: 0.0625rem;
          }
        `}
      </style>
    </>
  );
};

export default CustomTextfield;
