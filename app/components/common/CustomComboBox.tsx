import {useEffect, useRef, useState} from 'react';
import { CustomComboBoxProps } from './types';
import { Typography } from '..';

const CustomComboBox = ({ label, placeholder, options, selectedOptions, onChange, detail, error }: CustomComboBoxProps) => {
  const [query, setQuery] = useState('');
  const [filteredOptions, setFilteredOptions] = useState(options);

  const textFieldRef = useRef<any>(null);
  const checkboxContainerRef = useRef<HTMLDivElement | null>(null);
  const chipsContainerRef = useRef<HTMLDivElement | null>(null);

  // 1) Filter options based on text input
  useEffect(() => {
    const el = textFieldRef.current;
    if (!el) return;

    const handleInput = (event: any) => {
      const value = event.target?.value ?? '';
      setQuery(value);

      const lower = value.toLowerCase();
      setFilteredOptions(
        options.filter((c) =>
          c.label.toLowerCase().includes(lower),
        ),
      );
    };

    el.addEventListener('input', handleInput);

    return () => {
      el.removeEventListener('input', handleInput);
    };
  }, []);

  // 2) Handle checkbox changes (multi-select)
  useEffect(() => {
    const container = checkboxContainerRef.current;
    if (!container) return;

    const handleChange = (event: Event) => {
      const target = event.target as any;
      if (!target || target.tagName?.toLowerCase() !== 's-checkbox') return;

      const value = target.value as string | undefined;
      const checked = !!target.checked;

      if (!value) return;

      onChange((prev) => {
        const set = new Set(prev);
        const find = options.find(option => String(option.id)  === value);
        if (find) {
          if (checked) {
            set.add(find);
          } else {
            set.delete(find);
          }
        }
        return Array.from(set);
      });
    };

    container.addEventListener('change', handleChange);

    return () => {
      container.removeEventListener('change', handleChange);
    };
  }, []);

  // 3) Handle chip remove clicks
  useEffect(() => {
    const container = chipsContainerRef.current;
    if (!container) return;

    const handleRemove = (event: Event) => {
      const target = event.target as any;
      // s-clickable-chip emits a `remove` event; we can listen on the container
      // but we need to ensure we're actually handling the chip itself
      const chip = target.closest?.('s-clickable-chip');
      if (!chip) return;

      const value = chip.getAttribute('data-id') as string | null;
      if (!value) return;

      onChange((prev) => prev.filter((item) => String(item.id) !== value));

      // Also uncheck the associated checkbox if visible
      const checkbox = document.querySelector(
        `s-checkbox[value="${value}"]`,
      ) as any;
      if (checkbox) {
        checkbox.checked = false;
      }
    };

    container.addEventListener('remove', handleRemove as any);

    return () => {
      container.removeEventListener('remove', handleRemove as any);
    };
  }, []);

  return (
    <s-box>
      <s-stack rowGap="small">
        <Typography type="heading" text={label} size="sm" />
        {/* Field that toggles the popover on click */}
        <s-clickable
          command="--toggle"
          commandFor="combobox-checkboxes"
          padding="none"
        >
          <s-text-field
            ref={textFieldRef}
            details={detail}
            id="combobox-query"
            icon="search"
            placeholder={placeholder}
            error={error}
            value={query}
            readOnly={false}
            autocomplete="off"
          />
        </s-clickable>
      </s-stack>

      {/* Selected chips below the field */}
      <div ref={chipsContainerRef as any}>
        {selectedOptions.length > 0 && (
          <s-stack
            direction="inline"
            gap="small-200"
            paddingBlockStart="small-200"
            alignItems="center"
          >
            {selectedOptions.map((item) => (
              <s-clickable-chip
                key={item.id}
                data-id={item.id}
                removable
                accessibilityLabel={`Remove ${item.label}`}
              >
                {item.label}
              </s-clickable-chip>
            ))}
          </s-stack>
        )}
      </div>

      {/* Popover with checkbox list */}
      <s-popover id="combobox-checkboxes">
        <s-box padding="small">
          <div ref={checkboxContainerRef as any}>
            {filteredOptions.map((option) => (
              <s-stack
                key={option.id}
                direction="inline"
                alignItems="center"
                gap="small-200"
              >
                <s-checkbox
                  id={`checkbox-${option.id}`}
                  label={option.label}
                  name="options"
                  value={option.id}
                  checked={selectedOptions.some((i) => i.id === option.id)}
                />
              </s-stack>
            ))}

            {filteredOptions.length === 0 && (
              <s-text color="subdued">No matches</s-text>
            )}
          </div>
        </s-box>
      </s-popover>
    </s-box>
  );
}

export default CustomComboBox;
