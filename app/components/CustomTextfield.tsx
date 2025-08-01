import { Card, Select, TextField } from "@shopify/polaris"
import type { CountryOption} from "app/utils";
import { generateCountryOptions } from "app/utils";
import { useState } from "react"
import ReactCountryFlag from 'react-country-flag';

interface CustomTextfieldProps {
  label: string
  type?: 'text' | 'email' | 'number' | 'integer' | 'password' | 'search' | 'tel' | 'url' | 'date' | 'datetime-local' | 'month' | 'time' | 'week' | 'currency'
  autoComplete?: string
  currentValue: string
  onChange: (value: string) => void
  error?: string
  insideCard?: boolean
  multiline?: number | undefined
}

const countryOptions = generateCountryOptions();

const CustomTextfield = ({ label, type, autoComplete, currentValue, onChange, error, multiline, insideCard = false}: CustomTextfieldProps) => {
  const [countryCode, setCountryCode] = useState('+65');
  
  // Get current country's phone number length
  const getCurrentPhoneLength = () => {
    const country = countryOptions.find(option => option.value === countryCode);
    return country ? (country as CountryOption).phoneLength : 10;
  };

  // Handle country code change
  const handleCountryChange = (newCountryCode: string) => {
    setCountryCode(newCountryCode);
    
    // If phone number is longer than new country's max length, truncate it
    if (type === 'tel' && currentValue) {
      const newCountry = countryOptions.find(option => option.value === newCountryCode)  as CountryOption;
      if (newCountry && currentValue.length > newCountry.phoneLength) {
        const truncatedValue = currentValue.slice(0, newCountry.phoneLength);
        onChange(truncatedValue);
      }
    }
  };
  
  const renderTextfield = () => {
    return (
      <TextField
        id={label.toLowerCase()}
        name={label.toLowerCase()}
        type={type || "text"}
        label={label}
        size="medium"
        value={currentValue}
        onChange={(value) => {
          if (type === 'tel') {
            const numericValue = value.replace(/\D/g, '');
            const maxLength = getCurrentPhoneLength();
            const restrictedValue = numericValue.slice(0, maxLength);
            onChange(restrictedValue);
          } else {
            onChange(value);
          }
        }}
        autoComplete={autoComplete || "off"}
        multiline={ multiline || false}
        error={error}
        maxLength={type === 'tel' ? getCurrentPhoneLength() : undefined}
        // {...(type === 'tel' && {
        //   connectedLeft: (
        //     <Select
        //       value={countryCode}
        //       label="Country code"
        //       onChange={(value) => handleCountryChange(value)}
        //       labelHidden
        //       options={countryOptions.map(option => ({
        //         ...option,
        //         prefix: (
        //           <ReactCountryFlag
        //             countryCode={option.countryCode}
        //             svg
        //             style={{ width: '20px', height: '15px', marginRight: '6px' }}
        //           />
        //         )
        //       }))}
        //     />
        //   )
        // })}
      />
    )
  }

  return (
    <>
      {insideCard ? 
        <Card padding={'800'} roundedAbove="sm">
         {renderTextfield()}
        </Card>
      :
        renderTextfield()
      }
    </>
  );
}

export default CustomTextfield;