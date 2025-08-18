import { BlockStack, Box, Button, Combobox, Icon, InlineStack, Listbox, Tag } from "@shopify/polaris";
import { SearchIcon } from "@shopify/polaris-icons";
import { escapeSpecialRegExCharacters } from "app/utils";
import { useCallback, useState } from "react";

type CustomComboBoxProps = {
  content: {
    label: string;
    placeholder?: string;
    options: {
      label: string;
      value: string;
    }[];
    helpText?: React.ReactNode;
    resourceName: {
      singular: string;
      plural: string;
    }
  }
  multiple?: boolean;
  primaryAction?: {
    label: string;
    onAction: () => void;
  }
  includeIcon: boolean;
  onChange: (selected: string | string[], action: 'add' | 'remove') => void;
}

const CustomComboBox = ({
  multiple = false,
  includeIcon = false,
  content,
  primaryAction,
  onChange
}: CustomComboBoxProps) => {
  const [selectedOption, setSelectedOption] = useState<string | undefined>();
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [options, setOptions] = useState(content.options);

  const updateText = useCallback(
    (value: string) => {
      setInputValue(value);

      if (value === '') {
        setOptions(content.options);
        return;
      }

      const filterRegex = new RegExp(escapeSpecialRegExCharacters(value), 'i');
      const resultOptions = content.options.filter((option) =>
        option.label.match(filterRegex),
      );
      setOptions(resultOptions);
    },
    [content.options],
  );

  const updateSelection = useCallback(
    (selected: string) => {
      if (multiple) {
        let updatedSelection: string[];
        if (selectedOptions.includes(selected)) {
          updatedSelection = selectedOptions.filter((option) => option !== selected);
        } else {
          updatedSelection = [...selectedOptions, selected];
        }
        setSelectedOptions(updatedSelection);
        updateText('');
        onChange(selected, 'add');
      }
      else {
        const matchedOption = options.find((option) => {
          return option.value.match(selected);
        });
  
        setSelectedOption(selected);
        setInputValue((matchedOption && matchedOption.label) || '');
        onChange(selected, 'add');
      }
    },
    [multiple, onChange, options, selectedOptions, updateText],
  );

  const optionsMarkup =
    options.length > 0
      ? options.map((option) => {
          const {label, value} = option;

          return (
            <Listbox.Option
              key={`${value}`}
              value={value}
              selected={multiple ? selectedOptions.includes(value) : selectedOption === value}
              accessibilityLabel={label}
            >
              {label}
            </Listbox.Option>
          );
        })
      : null;

  const removeTag = useCallback(
    (tag: string) => () => {
      const options = [...selectedOptions];
      const removedOption = options[options.indexOf(tag), 1]
      options.splice(options.indexOf(tag), 1);
      setSelectedOptions(options);
      onChange(removedOption, 'remove')
    },
    [onChange, selectedOptions],
  );

  const tagsMarkup =
    <>
      {selectedOptions.length > 0 && (
        <InlineStack gap="200">
          <div style={{ background: 'black', color: 'white', borderRadius: '8px', paddingInline: '8px' }}>
            <Button 
              variant='monochromePlain'
              onClick={() => {
                setSelectedOptions([]);
                onChange([], 'remove');
              }}
            >
              Remove all
            </Button>
          </div>

        {selectedOptions.map((value) => {
          const matchedOption = content.options.find((option) => option.value === value);
          return (
            <Tag key={value} onRemove={removeTag(value)}>
              {matchedOption ? matchedOption.label : value}
            </Tag>
          );
        })}
      </InlineStack>
      )}
    </>

  return (
    <Combobox
      allowMultiple={multiple}
      activator={
        <BlockStack gap="200">
          <InlineStack blockAlign="center" gap="400" wrap={false}>
            <Box width="50%">
              <Combobox.TextField
                prefix={includeIcon ? <Icon source={SearchIcon} /> : undefined}
                onChange={updateText}
                label={content.label}
                value={inputValue}
                placeholder={content.placeholder ?? undefined}
                autoComplete="off"
              />
            </Box>

            {primaryAction && (
              <div style={{ marginTop: '20px' }}>
                <Button variant="secondary" onClick={primaryAction.onAction}>
                  {primaryAction.label}
                </Button>
              </div>
            )}
          </InlineStack>

          {multiple && (
            <>
              <div style={{ color: 'GrayText' }}>
                {`${selectedOptions.length} ${
                  selectedOptions.length === 1
                    ? content.resourceName.singular
                    : content.resourceName.plural
                } selected`}
                {content.helpText && <> {content.helpText}</>}
              </div>
              {tagsMarkup}
            </>
          )}
        </BlockStack>

      }
    >
    {optionsMarkup ? (
        <Listbox onSelect={updateSelection}>{optionsMarkup}</Listbox>
      ) : null}
    </Combobox>
  )
}

export default CustomComboBox;