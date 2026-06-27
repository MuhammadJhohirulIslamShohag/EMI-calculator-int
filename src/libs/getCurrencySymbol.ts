// libs/getCurrencySymbol.ts

/**
 * Pure Utility Function.
 * Dynamically extracts a clean, isolated currency sign (e.g., "৳", "$", "€") 
 * from any standard 3-letter ISO 4217 code using the native browser environment runtime.
 * * @param currencyCode - The 3-letter target ISO code string (e.g., "BDT", "USD")
 * @returns The pure isolated currency symbol string, or the fallback code if parsing fails.
 */
export const getCurrencySymbol = (currencyCode: string): string => {
  try {
    /**
     * FIX: We change 'undefined' to 'currencyCode === "BDT" ? "bn-BD" : undefined'
     * If the currency is BDT, we explicitly force the Bangladeshi Bengali locale ("bn-BD").
     * This forces the engine to output the local "৳" symbol instead of the fallback "BDT" text code.
     */
    const targetLocale = currencyCode === "BDT" ? "bn-BD" : undefined;

    const formatter = new Intl.NumberFormat(targetLocale, {
      style: "currency",
      currency: currencyCode,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });

    // Format a base test integer value of 0 (outputs "০৳" or "৳০" depending on system interpretation)
    const localizedString = formatter.format(0);

    /**
     * UPDATED REGEX: Added [০-৯] to strip out native Bengali digit numbers alongside standard western digits.
     * /[0-9০-৯\s.,]/g handles:
     * - 0-9 and ০-৯: Removes both Western and Bengali zeros
     * - \s, .,    : Trashes whitespaces and period fragments
     */
    const pureSymbol = localizedString.replace(/[0-9০-৯\s.,]/g, "");

    return pureSymbol;
    
  } catch (e) {
    // If an error pops up, return the original currency code string as a safe fallback
    return currencyCode; 
  }
};