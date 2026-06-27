// components/EMICalculator/EMICalculator.tsx
import React from "react";
// Import the custom business logic hook that tracks inputs and runs math calculations
import { useEMICalculator } from "../../hooks/useEMICalculator";
// Import reusable atomic UI components for input collection and result outputting
import { InputField } from "../InputField/InputField";
import { ResultDisplay } from "../ResultDisplay/ResultDisplay";
// Import utility function that dynamically extracts structural symbols ($, ৳, €) from ISO codes
import { getCurrencySymbol } from "../../libs/getCurrencySymbol";

/**
 * Static configuration configuration for supported world currencies.
 * Used to populate the currency selection dropdown list mapping.
 */
const AVAILABLE_CURRENCIES = [
  { code: "BDT", label: "BDT (৳)" },
  { code: "USD", label: "USD ($)" },
  { code: "EUR", label: "EUR (€)" },
  { code: "GBP", label: "GBP (£)" },
  { code: "INR", label: "INR (₹)" },
  { code: "JPY", label: "JPY (¥)" },
];

/**
 * EMICalculator Presentational Container Component.
 * Implements the premium curved mobile visual design system with dynamic canvas animations.
 */
export const EMICalculator: React.FC = () => {
  // Extract reactive states and dispatch update handlers from our business logic hook layer
  const {
    principal,
    interestRate,
    tenure,
    currency,
    emi,
    totalInterest,
    totalPayment,
    updatePrincipal,
    updateInterestRate,
    updateTenure,
    updateCurrency,
  } = useEMICalculator();

  // Convert the active 3-letter currency string (e.g. "BDT") into a singular clean layout icon (e.g. "৳")
  const currentSymbol = getCurrencySymbol(currency);

  return (
    <div>
      {/* Main outer card shell wrapping both the hero artwork and the system parameters */}
      <div className="form-group-list premium-calculator-card">
        {/* 1. Header Banner Image: Hosts background image vector illustrations and absolute overlays */}
        <div className="calculator-hero-banner">
          {/* Linear gradient veil to ensure text contrast stays clean across light/dark backgrounds */}
          <div className="banner-overlay-gradient"></div>
          <h2 className="banner-title">EMI Calculator</h2>

          {/* Floating Currency Symbols: Animated graphics running infinite loop soft CSS transitions */}
          <span className="floating-icon icon-1">{currentSymbol}</span>
          <span className="floating-icon icon-2">{currentSymbol}</span>
          <span className="floating-icon icon-3">{currentSymbol}</span>
        </div>

        {/* 2. Interactive Input Controls: Secondary layout grid block hosting form components */}
        <div className="currency-switcher">
          {/* Native Dropdown selector wrapper managing active state mutations for global localization */}
          <div className="input-container">
            <label className="input-label">Select Currency</label>
            <select
              className="text-input"
              value={currency}
              onChange={(e) => updateCurrency(e.target.value)}
              style={{ cursor: "pointer" }}
            >
              {AVAILABLE_CURRENCIES.map((cur) => (
                <option key={cur.code} value={cur.code}>
                  {cur.label}
                </option>
              ))}
            </select>
          </div>

          {/* Principal Field: Sanitized text capture box reporting back updates to internal state tracking */}
          <InputField
            label={`Loan Amount (${currency})`}
            value={principal}
            onChange={updatePrincipal}
          />

          {/* Interest Field: Captures rate of return percentage alongside important localization placeholder text notes */}
          <InputField
            label="Interest Rate (% P.A.)- Please Try to Get Islamic Bank interest Free Loan If Possible"
            value={interestRate}
            onChange={updateInterestRate}
          />

          {/* Duration Field: Controls total length of loan lifecycle converted into payment period values */}
          <InputField
            label="Tenure (Years)"
            value={tenure}
            onChange={updateTenure}
          />
        </div>
      </div>

      {/* Aesthetic breaks establishing strong vertical structural rhythm splits across layout zones */}
      <hr className="results-divider" />

      {/* 3. Output Parameters Container: Renders calculations dynamically transformed through local Intl formatters */}
      <div className="results-list">
        {/* Standard monthly structural distribution breakdowns */}
        <ResultDisplay label="Monthly EMI" value={emi} currency={currency} />

        {/* Flat tracking parameter evaluating base loan values entered by user */}
        <ResultDisplay
          label="Principal Amount"
          value={principal}
          currency={currency}
        />

        {/* Sum calculation tracking generated price of borrowing capital over full lifetime operations */}
        <ResultDisplay
          label="Total Interest"
          value={totalInterest}
          currency={currency}
        />

        {/* High-contrast signature callout highlighting total sum operations including compounding parameters */}
        <ResultDisplay
          label="Total Overall Payment"
          value={totalPayment}
          currency={currency}
          isTotal
        />
      </div>
    </div>
  );
};
