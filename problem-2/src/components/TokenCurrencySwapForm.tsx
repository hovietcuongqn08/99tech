import {
  Box,
  FormControl,
  Grid,
  Paper,
  TextField,
  Typography,
  Backdrop,
  IconButton,
  CircularProgress,
} from "@mui/material";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import SwapVertIcon from "@mui/icons-material/SwapVert";
import TokenCurrencySelect from "./TokenCurrencySelect";
import LoadingState from "./LoadingState";
import SwapButton from "./SwapButton";
import ExchangeRate from "./ExchangeRate";
import { useTokenSwap } from "../hooks/useTokenSwap";
import { initialValues } from "../types/token";

const validationSchema = Yup.object().shape({
  fromAmount: Yup.number()
    .min(0, "Amount must be positive")
    .required("Required"),
  toAmount: Yup.number().min(0, "Amount must be positive").required("Required"),
  fromCurrency: Yup.string().required("Required"),
  toCurrency: Yup.string().required("Required"),
});

const TokenCurrencySwapForm = () => {
  const {
    tokenCurrencies,
    isLoading,
    isSwapping,
    calculateCurrency,
    handleSubmit,
  } = useTokenSwap();

  if (isLoading) {
    return <LoadingState />;
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: { xs: 2, sm: 3, md: 4 },
        background: "linear-gradient(135deg, #f5f7fa 0%, #e4e7eb 100%)",
      }}
    >
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, errors, touched, setFieldValue }) => {
          const handleSwapDirections = () => {
            setFieldValue("fromCurrency", values.toCurrency);
            setFieldValue("toCurrency", values.fromCurrency);
            if (values.fromAmount) {
              const newToAmount = calculateCurrency(
                Number(values.fromAmount),
                values.toCurrency,
                values.fromCurrency
              );
              setFieldValue("toAmount", newToAmount);
            }
          };

          return (
            <Form style={{ width: "100%", maxWidth: "640px" }}>
              <Paper
                elevation={4}
                sx={{
                  padding: { xs: 3, sm: 4 },
                  width: "100%",
                  margin: "auto",
                  borderRadius: 4,
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.95) 100%)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.3)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                  position: "relative",
                  overflow: "hidden",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "4px",
                    background: "linear-gradient(90deg, #2196F3, #21CBF3)",
                  },
                }}
              >
                <Typography
                  variant="h4"
                  gutterBottom
                  sx={{
                    fontSize: { xs: "1.75rem", sm: "2rem", md: "2.25rem" },
                    fontWeight: 600,
                    background: "linear-gradient(90deg, #2196F3, #21CBF3)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    textAlign: "center",
                    mb: { xs: 3, sm: 4 },
                  }}
                >
                  Swap Tokens
                </Typography>

                <Box sx={{ position: "relative", mb: 4 }}>
                  <FormControl fullWidth margin="normal">
                    <Grid container spacing={{ xs: 1, sm: 2 }}>
                      <Grid item xs={12} sm={8}>
                        <Field
                          as={TextField}
                          label="You Pay"
                          name="fromAmount"
                          fullWidth
                          type="number"
                          variant="outlined"
                          error={touched.fromAmount && !!errors.fromAmount}
                          helperText={touched.fromAmount && errors.fromAmount}
                          onChange={(
                            e: React.ChangeEvent<HTMLInputElement>
                          ) => {
                            const fromAmount = parseFloat(e.target.value);
                            setFieldValue("fromAmount", fromAmount);

                            if (values.fromCurrency && values.toCurrency) {
                              const toAmount = calculateCurrency(
                                fromAmount,
                                values.fromCurrency,
                                values.toCurrency
                              );
                              setFieldValue("toAmount", toAmount);
                            }
                          }}
                          InputProps={{
                            sx: {
                              borderRadius: 2,
                              bgcolor: "rgba(255, 255, 255, 0.8)",
                              "& .MuiOutlinedInput-notchedOutline": {
                                borderColor: "rgba(33, 150, 243, 0.2)",
                              },
                              "&:hover .MuiOutlinedInput-notchedOutline": {
                                borderColor: "rgba(33, 150, 243, 0.5)",
                              },
                              "&.Mui-focused .MuiOutlinedInput-notchedOutline":
                                {
                                  borderColor: "#2196F3",
                                },
                            },
                          }}
                        />
                      </Grid>

                      <Grid item xs={12} sm={4}>
                        <TokenCurrencySelect
                          value={values.fromCurrency}
                          disabledValue={values.toCurrency}
                          options={tokenCurrencies}
                          onChange={(value: string) => {
                            setFieldValue("fromCurrency", value);
                            if (values.fromAmount && values.toCurrency) {
                              const toAmount = calculateCurrency(
                                Number(values.fromAmount),
                                value,
                                values.toCurrency
                              );
                              setFieldValue("toAmount", toAmount);
                            }
                          }}
                        />
                      </Grid>
                    </Grid>
                  </FormControl>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      my: 2,
                      position: "relative",
                      zIndex: 2,
                    }}
                  >
                    <IconButton
                      onClick={handleSwapDirections}
                      sx={{
                        bgcolor: "background.paper",
                        boxShadow: "0 4px 12px rgba(33, 150, 243, 0.2)",
                        width: 40,
                        height: 40,
                        transition: "all 0.3s ease",
                        "&:hover": {
                          bgcolor: "background.paper",
                          transform: "scale(1.1) rotate(180deg)",
                          boxShadow: "0 6px 16px rgba(33, 150, 243, 0.3)",
                        },
                      }}
                    >
                      <SwapVertIcon sx={{ color: "#2196F3" }} />
                    </IconButton>
                  </Box>

                  <FormControl fullWidth margin="normal">
                    <Grid container spacing={{ xs: 1, sm: 2 }}>
                      <Grid item xs={12} sm={8}>
                        <Field
                          as={TextField}
                          label="You Receive"
                          name="toAmount"
                          fullWidth
                          type="number"
                          variant="outlined"
                          error={touched.toAmount && !!errors.toAmount}
                          helperText={touched.toAmount && errors.toAmount}
                          disabled
                          InputProps={{
                            sx: {
                              borderRadius: 2,
                              bgcolor: "rgba(255, 255, 255, 0.8)",
                              "& .MuiOutlinedInput-notchedOutline": {
                                borderColor: "rgba(33, 150, 243, 0.2)",
                              },
                              "&:hover .MuiOutlinedInput-notchedOutline": {
                                borderColor: "rgba(33, 150, 243, 0.5)",
                              },
                              "&.Mui-focused .MuiOutlinedInput-notchedOutline":
                                {
                                  borderColor: "#2196F3",
                                },
                              "&.Mui-disabled": {
                                bgcolor: "rgba(33, 150, 243, 0.02)",
                                "& .MuiOutlinedInput-notchedOutline": {
                                  borderColor: "rgba(33, 150, 243, 0.1)",
                                },
                              },
                            },
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TokenCurrencySelect
                          value={values.toCurrency}
                          disabledValue={values.fromCurrency}
                          options={tokenCurrencies}
                          onChange={(value: string) => {
                            setFieldValue("toCurrency", value);
                            if (values.fromAmount && values.fromCurrency) {
                              const toAmount = calculateCurrency(
                                Number(values.fromAmount),
                                values.fromCurrency,
                                value
                              );
                              setFieldValue("toAmount", toAmount);
                            }
                          }}
                        />
                      </Grid>
                    </Grid>
                  </FormControl>
                </Box>

                <ExchangeRate
                  fromCurrency={values.fromCurrency}
                  toCurrency={values.toCurrency}
                  rate={calculateCurrency(
                    1,
                    values.fromCurrency,
                    values.toCurrency
                  )}
                />

                <SwapButton
                  isSwapping={isSwapping}
                  disabled={
                    isSwapping ||
                    !values.fromAmount ||
                    !values.fromCurrency ||
                    !values.toCurrency
                  }
                />

                <Backdrop
                  sx={{
                    color: "#fff",
                    zIndex: (theme) => theme.zIndex.drawer + 1,
                  }}
                  open={isSwapping}
                >
                  <CircularProgress color="inherit" />
                </Backdrop>
              </Paper>
            </Form>
          );
        }}
      </Formik>
    </Box>
  );
};

export default TokenCurrencySwapForm;
