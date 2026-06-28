import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [memories, setMemories] = useState([]);
  const [model, setModel] = useState("");
  const [reason, setReason] = useState("");

  const sendMessage = async () => {
    const res = await fetch(
      "http://localhost:5000/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message
        })
      }
    );

    const data = await res.json();

    setResponse(data.answer);
    setMemories(data.memories);
    setModel(data.model);
    setReason(data.reason);
  };

  return (
    <div className="container">
      <h1>🚀 AI Interview Coach</h1>

      <div className="card">
        <input
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
          placeholder="Ask something..."
        />

        <button onClick={sendMessage}>
          Send
        </button>
      </div>

      <div className="card">
        <h2>Response</h2>
        <pre>{response}</pre>
      </div>

      <div className="card">
        <h2>Memory</h2>

        {memories.length === 0 ? (
          <p>No memories yet</p>
        ) : (
          memories.map((m, i) => (
            <p key={i}>✅ {m}</p>
          ))
        )}
      </div>

      <div className="card">
        <h2>Model Routing</h2>

        <p>
          <strong>Model:</strong>{" "}
          {model}
        </p>

        <p>
          <strong>Reason:</strong>{" "}
          {reason}
        </p>
      </div>
    </div>
  );
}

export default App;