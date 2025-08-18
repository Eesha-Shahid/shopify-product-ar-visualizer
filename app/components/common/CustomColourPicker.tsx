import type { HSBColor} from "@shopify/polaris";
import { hsbToRgb, rgbToHex, rgbToHsb, hexToRgb, InlineStack, ColorPicker, BlockStack, TextField } from "@shopify/polaris";
import type { Color } from "app/models";
import { useState, useEffect } from "react";

const CustomColourPicker = ({ value, onChange, centered = false }: { 
  value: string | null, 
  onChange: (value: string | null) => void,
  centered?: boolean,
}) => {
  const [colour, setColour] = useState<HSBColor | null>()  

  const handleColorPickerChange = (newColor: Color) => {
    setColour(newColor)
    const rgb = hsbToRgb(newColor);
    const hex = rgbToHex(rgb);
    onChange(hex)
  };

  useEffect(() => {
    if (value) {
      setColour(rgbToHsb(hexToRgb(value)))
    }
    else {
      setColour(null)
    }
  },[value])

  if (!colour) return null;
  
  return (
  <InlineStack gap="1000" align={`${centered ? 'center' : 'start'}`}>
    {colour && 
      <ColorPicker 
        color={colour}
        onChange={handleColorPickerChange}
      />
    }
    {value && 
      <BlockStack align="center">
        <TextField
          label="Hex Colour Code"
          value={value}
          onChange={(newValue) => {
            onChange(newValue);
            if (/^#([0-9A-F]{6})$/i.test(newValue)) {
              const rgb = hexToRgb(newValue);
              const hsb = rgbToHsb(rgb);
              setColour(hsb);
            }
          }}
          autoComplete="off"
        />
      </BlockStack>
    }
  </InlineStack>
  )
}

export default CustomColourPicker;