import { ToneValue } from "app/constants/enums";
import { CustomInlineError, Typography } from "app/components";
import { CustomTextfieldProps } from "./types";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

const CustomTextfield: React.FC<CustomTextfieldProps> = ({
  id,
  label,
  detail,
  currentValue,
  required = false,
  type = "text",
  size = "base",
  onChange,
  onInput,
  onFocus,
  error,
  icon,
  min,
  max,
  suffix,
  prefix,
  inputMode,
  placeholder,
}) => {
  const handleEvent = (e: any) => {
    if (onChange) onChange(e.target.value);
    else if (onInput) onInput(e.target.value);
  };

  const renderLabel = () => (
    <>
      {label && (
        <s-stack direction="inline">
          <Typography type="heading" text={label} size="sm" />
          {required && (
            <Typography
              type="heading"
              text="*"
              size="sm"
              tone={ToneValue.Critical}
              style={{ marginLeft: "0.2rem" }}
            />
          )}
        </s-stack>
      )}
    </>
  );

  const renderField = (children: React.ReactNode) => (
    <s-stack rowGap="small">
      {renderLabel()}
      {children}
    </s-stack>
  );

  if (type === "number") {
    return (
      <>
        {size === "small" ? (
          <>
            {renderField(
              <s-stack rowGap="small">
                <s-stack maxInlineSize="140px">
                  <s-number-field
                    id={id}
                    autocomplete="off"
                    required={required}
                    value={currentValue}
                    error={error}
                    min={min}
                    max={max}
                    prefix={prefix}
                    suffix={suffix}
                    inputMode={inputMode}
                    {...(onChange
                      ? { onChange: handleEvent }
                      : { onInput: handleEvent })}
                    placeholder={placeholder}
                  />
                </s-stack>
                <s-text color="subdued">{detail}</s-text>
              </s-stack>,
            )}
          </>
        ) : (
          <>
            {renderField(
              <s-number-field
                id={id}
                autocomplete="off"
                required={required}
                value={currentValue}
                error={error}
                min={min}
                max={max}
                prefix={prefix}
                suffix={suffix}
                inputMode={inputMode}
                {...(onChange
                  ? { onChange: handleEvent }
                  : { onInput: handleEvent })}
                placeholder={placeholder}
              />,
            )}
          </>
        )}
      </>
    );
  } else if (type === "email") {
    return (
      <>
        {renderField(
          <s-email-field
            id={id}
            autocomplete="off"
            placeholder={placeholder}
            value={currentValue}
            error={error}
            {...(onChange
              ? { onChange: handleEvent }
              : { onInput: handleEvent })}
          />,
        )}
      </>
    );
  } else if (type === "textarea") {
    return (
      <>
        {renderField(
          <s-text-area
            id={id}
            autocomplete="off"
            required={required}
            error={error}
            value={currentValue}
            placeholder={placeholder}
            rows={5}
            {...(onChange
              ? { onChange: handleEvent }
              : { onInput: handleEvent })}
          />,
        )}
      </>
    );
  } else if (type === "tel" && onChange) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: '0.7rem' }}>
        <label
          htmlFor={label?.toLowerCase()}
          style={{
            fontWeight: 500,
            fontSize: "0.9rem",
            color: 'black'
          }}
        >
          {label}
        </label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <PhoneInput
            id={label?.toLowerCase()}
            autocomplete="off"
            international
            defaultCountry="SG"
            value={currentValue}
            onChange={(value) => onChange(value || "")}
          />
          <CustomInlineError error={error} />
        </div>
      </div>
    );
  }

  return (
    <>
      {size === "small" ? (
        <>
          {renderField(
            <s-stack rowGap="small">
              <s-stack maxInlineSize="200px">
                <s-text-field
                  id={id}
                  autocomplete="off"
                  required={required}
                  value={currentValue}
                  {...(onChange
                    ? { onChange: handleEvent }
                    : { onInput: handleEvent })}
                  onFocus={onFocus}
                  prefix={prefix}
                  suffix={suffix}
                  icon={icon}
                  placeholder={placeholder}
                  error={error}
                />
              </s-stack>
              <s-text color="subdued">{detail}</s-text>
            </s-stack>,
          )}
        </>
      ) : (
        <>
          {renderField(
            <s-text-field
              id={id}
              autocomplete="off"
              required={required}
              value={currentValue}
              {...(onChange
                ? { onChange: handleEvent }
                : { onInput: handleEvent })}
              onFocus={onFocus}
              prefix={prefix}
              suffix={suffix}
              icon={icon}
              placeholder={placeholder}
              error={error}
            />,
          )}
        </>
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
