import { Box, Typography } from "@mui/material";

interface ExchangeRateProps {
  fromCurrency: string;
  toCurrency: string;
  rate: string;
}

const ExchangeRate = ({
  fromCurrency,
  toCurrency,
  rate,
}: ExchangeRateProps) => {
  if (!fromCurrency || !toCurrency) return null;

  return (
    <Box
      sx={{
        mt: { xs: 2, sm: 3 },
        p: { xs: 1.5, sm: 2 },
        borderRadius: 2,
        bgcolor: "rgba(33, 150, 243, 0.04)",
        border: "1px solid rgba(33, 150, 243, 0.1)",
      }}
    >
      <Typography
        variant="body2"
        sx={{
          color: "text.secondary",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: { xs: 0.5, sm: 1 },
          fontFamily: "monospace",
          fontSize: { xs: "0.875rem", sm: "1rem" },
        }}
      >
        <span style={{ opacity: 0.7 }}>1 {fromCurrency} = </span>
        <span style={{ color: "#2196F3", fontWeight: 600 }}>{rate}</span>
        <span style={{ opacity: 0.7 }}>{toCurrency}</span>
      </Typography>
    </Box>
  );
};

export default ExchangeRate;
