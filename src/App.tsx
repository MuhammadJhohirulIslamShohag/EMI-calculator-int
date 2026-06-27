// App.tsx
import "./App.css";
// Import the orchestrator component containing our custom hooks and layout wrappers
import { EMICalculator } from "./components/EMICalculator/EMICalculator";

/**
 * Root Application Core Entry Component.
 * Acts as the structural viewport scaffold containing global layout containers.
 */
function App() {
  return (
    /* Semantic HTML5 element wrapping the core workspace viewport profile.
      Triggers structural alignment properties (centering, padding grids) defined in App.css.
    */
    <section className="App">
      {/* Structural Flexbox wrapper managing fixed safety widths and margins.
        Applies glassmorphic variables, border clipping parameters, and shadow properties 
        to cleanly isolate the component frame away from the window bounds.
      */}
      <div className="calculator-container">
        {/* Render the fully encapsulated standalone calculation layout module */}
        <EMICalculator />
      </div>
    </section>
  );
}

export default App;
