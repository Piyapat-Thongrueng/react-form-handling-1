import "./App.css";
import { useState } from "react";

function App() {
  const [changedGreetingMessage, setChangedGreetingMessage] = useState("Greeting Message");
  const [inputVal, setInputVal] = useState("");

  const handleAdd = () => {
    setChangedGreetingMessage(inputVal);
  };

  return (
    <div className="App">
      <div className="greeting-container">{changedGreetingMessage}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input id="greeting-message" type="text" onChange={(e) => setInputVal(e.target.value)} />
      </div>

      <div className="buttons">
        <button onClick={handleAdd}>Update text</button>
      </div>
    </div>
  );
}

export default App;
