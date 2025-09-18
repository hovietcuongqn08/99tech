import { Select, MenuItem, Box, Typography } from "@mui/material";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export interface TokenCurrencyOption {
  currency: string;
  price: number;
  image: string;
}

export interface TokenCurrencySelectProps {
  value: string;
  options: TokenCurrencyOption[];
  disabledValue?: string;
  onChange(value: string): void;
}

export default function TokenCurrencySelect(props: TokenCurrencySelectProps) {
  const { value, options, disabledValue, onChange } = props;
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleImageError = (currency: string) => {
    setFailedImages((prev) => ({ ...prev, [currency]: true }));
  };

  return (
    <Select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      fullWidth
      displayEmpty
      renderValue={(selected) => {
        if (!selected) {
          return <Typography color="text.secondary">Select Token</Typography>;
        }
        const selectedOption = options.find((opt) => opt.currency === selected);
        if (!selectedOption) return null;

        return (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {!failedImages[selectedOption.currency] ? (
              <img
                src={selectedOption.image}
                alt={selectedOption.currency}
                onError={() => handleImageError(selectedOption.currency)}
                style={{
                  width: "24px",
                  height: "24px",
                  borderRadius: "50%",
                }}
              />
            ) : (
              <Box
                sx={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  bgcolor: "grey.200",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  color: "text.secondary",
                }}
              >
                {selectedOption.currency.slice(0, 2)}
              </Box>
            )}
            <Typography sx={{ fontWeight: 500 }}>
              {selectedOption.currency}
            </Typography>
          </Box>
        );
      }}
      sx={{
        height: 56,
        borderRadius: 2,
        backgroundColor: "white",
        "& .MuiSelect-select": {
          display: "flex",
          alignItems: "center",
          padding: "8px 14px",
        },
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: "rgba(0, 0, 0, 0.12)",
        },
        "&:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: "rgba(0, 0, 0, 0.23)",
        },
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: "#2196F3",
        },
      }}
    >
      {options.map((option) => (
        <MenuItem
          key={uuidv4()}
          value={option.currency}
          disabled={option.currency === disabledValue}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            py: 1.5,
            px: 2,
            "&:hover": {
              backgroundColor: "rgba(33, 150, 243, 0.08)",
            },
          }}
        >
          {!failedImages[option.currency] ? (
            <img
              src={option.image}
              alt={option.currency}
              onError={() => handleImageError(option.currency)}
              style={{
                width: "24px",
                height: "24px",
                borderRadius: "50%",
                flexShrink: 0,
              }}
            />
          ) : (
            <Box
              sx={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                bgcolor: "grey.200",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
                color: "text.secondary",
                flexShrink: 0,
              }}
            >
              {option.currency.slice(0, 2)}
            </Box>
          )}
          <Typography sx={{ fontWeight: 500 }}>{option.currency}</Typography>
        </MenuItem>
      ))}
    </Select>
  );
}
