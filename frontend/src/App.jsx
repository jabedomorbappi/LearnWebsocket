import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [socketStatus, setSocketStatus] = useState("Disconnected");
  const [inputText, setInputText] = useState("");
  const [echoedMessage, setEchoedMessage] = useState("No data received yet.");

  // Use a reference to keep our open WebSocket from resetting on re-renders
  const socketRef = useRef(null);

  useEffect(() => {
    // 1. DYNAMIC FIX: Capture the host IP automatically
    // On your computer, this will be "localhost"
    // On your mobile phone, this will automatically become "192.168.137.1"
    const hostIP = window.location.hostname;

    // 2. Build the socket URL dynamically using backticks
    const socketUrl = `ws://${hostIP}:8000/ws/echo/`;

    // Open the connection pipeline using our dynamic URL
    socketRef.current = new WebSocket(socketUrl);

    // When connection opens successfully
    socketRef.current.onopen = () => {
      setSocketStatus("Connected");
    };

    // When a live message comes down the pipe from Django
    socketRef.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setEchoedMessage(data.message);
    };

    // When connection shuts down
    socketRef.current.onclose = () => {
      setSocketStatus("Disconnected");
    };

    // Cleanup: Shut down the network pipe safely if user leaves
    return () => {
      if (socketRef.current) socketRef.current.close();
    };
  }, []);

  const sendToServer = () => {
    if (inputText.trim() === "" || socketStatus === "Disconnected") return;

    const payload = { message: inputText };
    
    // Convert our JavaScript object to a raw string and push it across the pipe
    socketRef.current.send(JSON.stringify(payload));
    setInputText(""); // Reset input box
  };

  return (
    <div className="container">
      <h2>Project 1: Live Echo System</h2>
      
      <div className={`status-badge ${socketStatus === "Connected" ? "connected" : "disconnected"}`}>
        Status: {socketStatus}
      </div>

      <div className="echo-display">
        {echoedMessage}
      </div>

      <div className="input-group">
        <input 
          type="text" 
          className="message-input"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type something for Django..."
        />
        <button className="send-btn" onClick={sendToServer}>Send</button>
      </div>
    </div>
  );
}

export default App;