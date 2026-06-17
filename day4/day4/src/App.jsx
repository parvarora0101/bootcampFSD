import { useEffect, useRef, useState } from "react";
import "./App.css";

const App = () => {
  const [firstCounter, setFirstCounter] = useState(0);
  const [secondCounter, setSecondCounter] = useState(0);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    alert("First counter button clicked!");
  }, [firstCounter]);

  return (
    <main className="counter-page">
      <h1>Counter Buttons</h1>

      <div className="counter-actions">
        <button
          className="counter"
          type="button"
          onClick={() => setFirstCounter(firstCounter + 1)}
        >
          First Counter: {firstCounter}
        </button>

        <button
          className="counter"
          type="button"
          onClick={() => setSecondCounter(secondCounter + 1)}
        >
          Second Counter: {secondCounter}
        </button>
      </div>
    </main>
  );
};

export default App;
