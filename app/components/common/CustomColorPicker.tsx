import { CustomTextfield, Typography } from ".";
import { ColorPickerProps } from "./types";

const CustomColorPicker = ({ label, color, onChange }: ColorPickerProps) => {
  return (
    <s-stack rowGap="small">
      {label && <Typography type="heading" size="base" text={label} />}
      <s-stack
        direction="inline"
        columnGap="base"
        alignItems="center"
        alignContent="center"
      >
        <s-color-picker
          value={color}
          onChange={(e) => onChange(e.currentTarget.value)}
        />
        <CustomTextfield
          prefix="#"
          size="small"
          label="Hex Code"
          currentValue={color?.startsWith("#") ? color.slice(1) : color}
          onChange={(value) => onChange(`#${value}`)}
        />
      </s-stack>
    </s-stack>
  );
};

export default CustomColorPicker;
