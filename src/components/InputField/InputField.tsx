// components/InputField.tsx
import React from "react";

/**
 * Interface defining the strict TypeScript properties expected by the InputField component.
 */
interface InputFieldProps {
  label: string; // The descriptive text displayed above the text field
  value: number; // The current numeric value stored in the parent component's state
  onChange: (value: number) => void; // Callback function triggered whenever a valid number is entered
}

/**
 * Reusable Atomic Presentational Input Component.
 * Uses a type="text" field backed by robust sanitization logic to handle numeric inputs gracefully.
 */
export const InputField: React.FC<InputFieldProps> = ({
  label,
  value,
  onChange,
}) => {
  /**
   * Main change handler event. Cleans the incoming text stream before passing it to the state modifier.
   */
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    console.log("Raw Input Value:", rawValue); // Debugging: Log the raw input value for tracing

    // 1. Safe Fallback: If the text field is entirely empty, instantly reset the parent state to 0
    if (rawValue === "0" || rawValue === "") {
      onChange(0);
      return;
    }

    // 2. Sanitization (Regex): Strip out everything that isn't a number (0-9) or a decimal point (.)
    const cleanValue = rawValue.replace(/[^0-9.]/g, "");

    // 3. String Parser: Cast the sanitized text string back into a standard JavaScript Float/Integer
    const parsedValue = Number(cleanValue);

    console.log("Parsed Numeric Value:", parsedValue); // Debugging: Log the parsed numeric value for tracing

    // 4. Verification Check: Guard statement ensuring that the parsed number is valid before updating state
    if (!isNaN(parsedValue)) {
      onChange(parsedValue);
    }
  };

  return (
    // Top-level structural form layout tracking global design style parameters
    <div className="input-container">
      {/* Dynamic typography element rendering field identities */}
      <label className="input-label">{label}</label>

      {/* Custom Input Node: 
        Uses type="text" to enable custom client-side filtering without native browser constraints.
        The ternary check 'value === 0 ? "0" : value' prevents the text box from clearing unexpectedly.
      */}
      <input
        type="text"
        className="text-input"
        value={value === 0 ? "0" : value}
        onChange={handleInputChange}
        placeholder="0.00"
      />
    </div>
  );
};
