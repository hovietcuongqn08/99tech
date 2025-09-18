export interface TokenCurrencyOption {
  currency: string;
  price: number;
  image: string;
}

export interface SwapFormValues {
  fromAmount: string;
  toAmount: string;
  fromCurrency: string;
  toCurrency: string;
}

export const initialValues: SwapFormValues = {
  fromAmount: "",
  toAmount: "",
  fromCurrency: "",
  toCurrency: "",
};
