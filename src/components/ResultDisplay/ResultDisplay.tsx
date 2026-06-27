// components/ResultDisplay.tsx
import React from "react";

/**
 * Interface defining the strict properties required by the ResultDisplay component.
 */
interface ResultDisplayProps {
  label: string; // The text string identifier (e.g., "Monthly EMI", "Total Interest")
  value: number; // The raw mathematical calculation figure passed down to be displayed
  currency: string; // The active 3-letter ISO code string (e.g., "BDT", "USD", "EUR")
  isTotal?: boolean; // Optional flag to trigger highlighted styling accents for final calculations
}

/**
 * Presentational Data Display Component.
 * Automatically transforms raw floating numbers into properly localized global currency strings.
 */
export const ResultDisplay: React.FC<ResultDisplayProps> = ({
  label,
  value,
  currency,
  isTotal = false,
}) => {
  /**
   * Browser-native Internationalization Engine (Intl.NumberFormat).
   * * This handles all global complexity automatically based on the 'currency' code:
   * - Dynamically appends the correct currency symbols (৳, $, €, etc.)
   * - Determines if the sign belongs before or after the numbers
   * - Correctly applies specific regional digit grouping spacing commas and periods
   * - Auto-truncates decimals for currencies that don't use cents (like Japanese Yen JPY)
   */
  // Inside components/ResultDisplay.tsx
  const targetLocale = currency === "BDT" ? "bn-BD" : undefined;

  const formattedValue = new Intl.NumberFormat(targetLocale, {
    style: "currency",
    currency: currency,
  }).format(value);

  return (
    /* Conditional Class Interpolation: 
      If 'isTotal' evaluates to true, it appends the "highlighted" class to instantly 
      trigger the signature layout color gradients we defined in App.css.
    */
    <div className={`result-row ${isTotal ? "highlighted" : ""}`}>
      {/* Label section (e.g., Total Interest) */}
      <span>{label}</span>

      {/* Output Value Node:
        Utilizes the 'result-value' class which sets typography properties to a Monospaced font family.
        This forces numeric digits to align perfectly vertically without jarring UI layout shaking.
      */}
      <span className="result-value">{formattedValue}</span>
    </div>
  );
};
