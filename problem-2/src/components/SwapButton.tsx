import { Box, Button, CircularProgress } from "@mui/material";

interface SwapButtonProps {
  isSwapping: boolean;
  disabled: boolean;
}

const SwapButton = ({ isSwapping, disabled }: SwapButtonProps) => {
  return (
    <Button
      type="submit"
      variant="contained"
      fullWidth
      disabled={disabled}
      sx={{
        mt: { xs: 3, sm: 4 },
        py: { xs: 1.5, sm: 2 },
        color: "white",
        borderRadius: { xs: "8px", sm: "12px" },
        background: "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
        boxShadow: "0 8px 16px rgba(33, 203, 243, .2)",
        transition: "all 0.3s ease",
        textTransform: "none",
        fontSize: "1.1rem",
        fontWeight: 500,
        "&:not(:disabled):hover": {
          background: "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
          transform: "translateY(-2px)",
          boxShadow: "0 12px 20px rgba(33, 203, 243, .3)",
        },
        "&:disabled": {
          background: "linear-gradient(45deg, #9e9e9e 30%, #bdbdbd 90%)",
          boxShadow: "none",
        },
      }}
    >
      {isSwapping ? (
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <CircularProgress size={24} color="inherit" />
          <span>Swapping...</span>
        </Box>
      ) : (
        "Create Swap →"
      )}
    </Button>
  );
};

export default SwapButton;
