import { ToneValue } from "app/constants/enums";
import { Typography } from "app/components";
import { CustomTabsProps } from "./types";

const CustomTabs = ({
  label,
  required = false,
  options,
  currentValue,
  onChange,
  interestFor
}: CustomTabsProps) => {
  const padding = interestFor === 'table' ? '8px 15px' : '10px 40px';
  const borderRadius = interestFor === 'table' ? '0.5rem' : '1.5rem';
  const gap = interestFor === 'table' ? 'small' : 'large';
  
  return (
    <s-stack rowGap="small">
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
      <s-stack direction="inline" gap={gap}>
        {options.map((option, index) => (
          <button
            type="button" 
            key={index}
            className={`custom-tab ${currentValue === option.value ? "active" : ""}`}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
        <style>
          {`
            .custom-tab {
              border: none;
              background: transparent;
              padding: ${padding};
              border-radius: ${borderRadius};
            }

            .custom-tab:hover {
              cursor: pointer;
              background: #EBEBEB;
            }

            .custom-tab.active {
              background: #EBEBEB;
            }
          `}
        </style>
      </s-stack>
    </s-stack>
  );
};

export default CustomTabs;
