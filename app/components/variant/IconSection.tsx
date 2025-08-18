import { useEffect, useState } from "react";
import { 
  BlockStack, 
  Box, 
  ColorPicker, 
  hexToRgb, 
  hsbToRgb, 
  InlineStack, 
  rgbToHex, 
  rgbToHsb, 
  Tabs, 
  Text,
  TextField 
} from "@shopify/polaris";

import { CustomDropZone } from "app/components";
import { iconlabels } from "app/constants"
import { AcceptedFileType } from "app/constants/enums";

// Types
import type { HSBColor} from "@shopify/polaris";
import type { Color } from "app/models";

export interface IconSectionProps {
  value: {
    hexColourCode: string | null;
    iconUrl: File | string | null;
  }
  onChange: {
    hexColourCode: (value: string | null) => void;
    iconUrl: (file: File | null) => void;
  }
}

export const IconSection = ({ value, onChange }: IconSectionProps) => {
  const [currentIconSetting, setCurrentIconSetting] = useState<number>(0);
  const [colour, setColour] = useState<HSBColor | null>()

  const handleColorPickerChange = (newColor: Color) => {
    setColour(newColor)
    const rgb = hsbToRgb(newColor);
    const hex = rgbToHex(rgb);
    onChange.hexColourCode(hex)
  };

  useEffect(() => {
    if (value.hexColourCode) {
      setColour(rgbToHsb(hexToRgb(value.hexColourCode)))
    }
    else {
      setColour(null)
    }
  },[value.hexColourCode])
  
  return (
  <BlockStack gap={'200'}>
    <Text as="h2" variant="headingSm">
      Icon
    </Text>
    <Tabs 
      tabs={iconlabels.map((label, i) => ({
        id: String(i + 1),
        content: label,
        accessibilityLabel: label,
      }))} 
      selected={currentIconSetting} 
      onSelect={(selectedTabIndex: number) => {
        setCurrentIconSetting(selectedTabIndex)
        selectedTabIndex === 0 
          ? onChange.hexColourCode(null)
          : onChange.iconUrl(null)
      }}
    >
      <Box paddingBlockStart="400">
        {
          currentIconSetting === 0 ? (
            <CustomDropZone 
              title="Upload New"
              subtitle="Accepts .jpg, .png"
              acceptedTypes={[AcceptedFileType.JPEG, AcceptedFileType.PNG]} 
              onChange={(files) => onChange.iconUrl(files as any)}
              value={value.iconUrl as File}
            />
          ) : (
            <InlineStack gap="1000" align="center">
              {colour && 
                <ColorPicker 
                  color={colour}
                  onChange={handleColorPickerChange}
                />
              }
              {value.hexColourCode && 
                <TextField
                  label="Hex Colour Code"
                  value={value.hexColourCode}
                  onChange={(newValue) => {
                    onChange.hexColourCode(newValue);
                    if (/^#([0-9A-F]{6})$/i.test(newValue)) {
                      const rgb = hexToRgb(newValue);
                      const hsb = rgbToHsb(rgb);
                      setColour(hsb);
                    }
                  }}
                  autoComplete="off"
                />
              }
            </InlineStack>
          )
        }
      </Box>
    </Tabs>
  </BlockStack>
  )
}