// hooks/useEMICalculator.ts
import { useState, useMemo } from "react";

/**
 * TypeScript Interface specifying the strict structural type contract
 * returned by the useEMICalculator custom hook.
 */
export interface UseEMICalculatorReturn {
  principal: number; // State: Active loan principal amount
  interestRate: number; // State: Annual interest percentage rate (P.A.)
  tenure: number; // State: Loan lifespan duration in years
  currency: string; // State: Core ISO 3-letter target currency flag (e.g. "BDT")
  emi: number; // Calculated: Calculated Equated Monthly Installment value
  totalInterest: number; // Calculated: Net raw interest fee accumulation sum
  totalPayment: number; // Calculated: Combined total repayment sum (Principal + Interest)
  updatePrincipal: (value: number) => void; // Dispatcher: State modifier tracking loan amount shifts
  updateInterestRate: (value: number) => void; // Dispatcher: State modifier tracking rate shifts
  updateTenure: (value: number) => void; // Dispatcher: State modifier tracking timeline shifts
  updateCurrency: (value: string) => void; // Dispatcher: State modifier tracking currency switches
}

/**
 * Custom React Hook managing the business logic for standard loan computations.
 * Leverages separation of concerns to keep processing completely decoupled from UI display elements.
 */
export const useEMICalculator = (
  initialPrincipal = 100000,
  initialRate = 10,
  initialTenure = 5,
  initialCurrency = "USD",
): UseEMICalculatorReturn => {
  // 1. Core State Hooks: Tracking individual variables for form fields independently
  const [principal, setPrincipal] = useState<number>(initialPrincipal);
  const [interestRate, setInterestRate] = useState<number>(initialRate);
  const [tenure, setTenure] = useState<number>(initialTenure);
  const [currency, setCurrency] = useState<string>(initialCurrency);

  /**
   * 2. Memoized Computational Block:
   * Wraps the complex exponential mathematical formula inside a useMemo container.
   * This ensures calculations are cached, preventing heavy processing runs on unrelated component re-renders.
   * It will only re-execute if 'principal', 'interestRate', or 'tenure' updates.
   */
  const calculations = useMemo(() => {
    const p = principal;

    // Convert Annual Percent Rate into a fractional Monthly Interest decimal
    // Example: 12% P.A. -> 12 / 12 / 100 = 0.01 per month
    const r = interestRate / 12 / 100;

    // Translate tenure lifespans from absolute years into aggregate payment months
    // Example: 5 Years -> 5 * 12 = 60 Months
    const n = tenure * 12;

    // Zero-Guard Short Circuit: Prevents divide-by-zero application crashes if values are cleared
    if (r === 0 || n === 0) {
      return {
        emi: p / (n || 1),
        totalPayment: p,
        totalInterest: 0,
      };
    }

    /**
     * Standard Amortization Formula for EMI computation:
     * * P * r * (1 + r)^n
     * EMI = ---------------------
     * (1 + r)^n - 1
     */
    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

    // Aggregation math: Total payment is the monthly payment multiplied by total months
    const totalPayment = emi * n;

    // Extraction math: Total fee paid to lender is total payment minus the starting principal borrowed
    const totalInterest = totalPayment - p;

    // 3. Sanitized Return Package: Checks output safety bounds against NaN evaluation leaks
    return {
      emi: isNaN(emi) ? 0 : emi,
      totalInterest: isNaN(totalInterest) ? 0 : totalInterest,
      totalPayment: isNaN(totalPayment) ? 0 : totalPayment,
    };
  }, [principal, interestRate, tenure]); // Dependency tracking arrays

  // 4. Expose the standard external abstraction context map
  return {
    principal,
    interestRate,
    tenure,
    currency,
    ...calculations, // Spreads emi, totalInterest, and totalPayment properties into the returned object
    updatePrincipal: setPrincipal,
    updateInterestRate: setInterestRate,
    updateTenure: setTenure,
    updateCurrency: setCurrency,
  };
};
