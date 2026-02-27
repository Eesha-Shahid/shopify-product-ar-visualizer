import React, { useState } from "react";

type Option = {
  label: string;
  value: number;
  colour: string | null;
  image: string | null;
};

type VariantSelectorProps = {
  options: Option[];
  selected: number;
  disabled: boolean;
  onChange: (value: number) => void;
};

export const VariantSelector = ({
  options,
  selected,
  disabled,
  onChange,
}: VariantSelectorProps) => {
  const [open, setOpen] = useState(false);

  const selectedOption = options.find((opt) => opt.value === selected);

  const handleSelect = (value: number) => {
    onChange(value);
    setOpen(false);
  };

  const renderSwatch = (colour: string | null, image: string | null) => {
    const baseStyle: React.CSSProperties = {
      width: "20px",
      height: "20px",
      borderRadius: "50%",
      display: "inline-block",
      position: "relative",
      flexShrink: 0,
      overflow: 'hidden',
    };

    if (image) {
      return (
        <span style={baseStyle}>
          <img
            src={image}
            alt=""
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </span>
      );
    }

    if (colour) {
      return <span style={{ ...baseStyle, backgroundColor: colour }} />;
    }

    // white circle with red slash
    return (
      <span
        style={{
          ...baseStyle,
          backgroundColor: "#ffffff",
          border: "1px solid #ccc",
        }}
      >
        <span
          style={{
            content: '""',
            position: "absolute",
            width: "100%",
            height: "1px",
            backgroundColor: "red",
            transform: "rotate(45deg)",
            top: "50%",
            left: "0",
          }}
        />
      </span>
    );
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "250px",
        margin: "0 auto",
      }}
    >
      <div
        onClick={() => !disabled && setOpen((prev) => !prev)}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "8px 12px",
          borderRadius: "2rem",
          fontWeight: "bold",
          backgroundColor: disabled ? "#d3d3d3" : "#b1dfe0",
          cursor: disabled ? "not-allowed" : "pointer",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          {selectedOption &&
            renderSwatch(
              selectedOption?.colour ?? null,
              selectedOption?.image ?? null,
            )}
          <span>{selectedOption?.label || "Select an option"}</span>
        </div>
        <span style={{ marginLeft: "auto" }}>▼</span>
      </div>

      {open && !disabled && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            marginTop: "4px",
            width: "100%",
            borderRadius: "1rem",
            background: "#fff",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            zIndex: 10,
            overflow: "hidden",
          }}
        >
          {options.length === 0 ? (
            <div style={{ padding: "8px 12px", color: "#888" }}>
              No items available
            </div>
          ) : (
            options.map((option) => (
              <div
                key={option.value}
                onClick={() => handleSelect(option.value)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "8px 12px",
                  gap: "8px",
                  cursor: "pointer",
                  backgroundColor:
                    selected === option.value ? "#e0f7f7" : "#fff",
                }}
              >
                {renderSwatch(option.colour, option.image)}
                <span>{option.label}</span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
