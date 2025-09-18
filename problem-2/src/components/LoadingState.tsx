import {
  Box,
  CircularProgress,
  Typography,
  useTheme,
  useMediaQuery,
} from "@mui/material";

const LoadingState = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      minHeight={{ xs: "300px", sm: "400px" }}
      gap={{ xs: 2, sm: 3 }}
      px={2}
    >
      <CircularProgress
        size={isSmallScreen ? 48 : 60}
        sx={{
          color: "#2196F3",
          "& .MuiCircularProgress-circle": {
            strokeLinecap: "round",
          },
        }}
      />
      <Typography
        variant="h6"
        sx={{
          fontSize: { xs: "1rem", sm: "1.25rem" },
          color: "text.secondary",
          fontWeight: 500,
          textAlign: "center",
          animation: "pulse 1.5s ease-in-out infinite",
          "@keyframes pulse": {
            "0%": { opacity: 0.6 },
            "50%": { opacity: 1 },
            "100%": { opacity: 0.6 },
          },
        }}
      >
        Loading available tokens...
      </Typography>
    </Box>
  );
};

export default LoadingState;
