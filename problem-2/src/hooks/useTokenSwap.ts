import { useState, useEffect } from "react";
import { TokenCurrencyOption } from "../types/token";

const TOKEN_BASE_IMAGE_URL =
  "https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/";

export const useTokenSwap = () => {
  const [tokenCurrencies, setTokenCurrencies] = useState<TokenCurrencyOption[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true);
  const [isSwapping, setIsSwapping] = useState(false);

  const calculateCurrency = (
    amount: number,
    fromCurrency: string,
    toCurrency: string
  ) => {
    const fromToken = tokenCurrencies.find(
      (token) => token.currency === fromCurrency
    );
    const toToken = tokenCurrencies.find(
      (token) => token.currency === toCurrency
    );

    if (fromToken && toToken && amount) {
      const fromPrice = parseFloat(fromToken.price.toString());
      const toPrice = parseFloat(toToken.price.toString());
      const result = amount * (fromPrice / toPrice);
      return Number.isFinite(result) ? result.toFixed(6) : "0";
    }

    return "0";
  };

  const handleSubmit = async () => {
    setIsSwapping(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      alert("Swap Successful!");
    } catch (error) {
      console.error("Swap failed:", error);
      alert("Swap failed. Please try again.");
    } finally {
      setIsSwapping(false);
    }
  };

  const fetchTokenData = async () => {
    try {
      const response = await fetch(
        "https://interview.switcheo.com/prices.json"
      );
      const data = await response.json();

      const tokenCurrencies = data
        .filter(
          (tokenCurrency: { currency: string; price: number }) =>
            tokenCurrency.price && tokenCurrency.price > 0
        )
        .map((tokenCurrency: { currency: string; price: number }) => ({
          ...tokenCurrency,
          price: tokenCurrency.price,
          image: `${TOKEN_BASE_IMAGE_URL}${tokenCurrency.currency}.svg`,
        }));

      setTokenCurrencies(tokenCurrencies);
    } catch (error) {
      console.error("Error fetching token data:", error);
      alert("Failed to load token data. Please refresh the page.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTokenData();
  }, []);

  return {
    tokenCurrencies,
    isLoading,
    isSwapping,
    calculateCurrency,
    handleSubmit,
  };
};
