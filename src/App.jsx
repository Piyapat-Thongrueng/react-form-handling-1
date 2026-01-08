import { useState } from "react";
import "./App.css";

function App() {
  const [showMessage, setShowMessage] = useState("Greeting Message");
  const [inputText, setInputText] = useState("");

  const handleShowMessage = (e) => {
    e.preventDefault();
    setShowMessage(inputText);
    setInputText("")
  };

  return (
    <div className="App">
      <div className="greeting-container">{showMessage}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input
          id="greeting-message"
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
      </div>

      <div className="buttons">
        <button onClick={handleShowMessage}>Update text</button>
      </div>
    </div>
  );
}

export default App;
