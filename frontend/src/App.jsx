import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");
  const loginWithOura = () => {
    const clientId = import.meta.env.VITE_OURA_CLIENT_ID;
    const redirectUri = import.meta.env.VITE_REDIRECT_URI;

    const url = `https://cloud.ouraring.com/oauth/authorize?client_id=${clientId}&response_type=code&redirect_uri=${encodeURIComponent(
      redirectUri
    )}&scope=email personal`;

    window.location.href = url;
  };
  const healthCheckBackend = async () => {
    try {
      const res = await fetch("http://localhost:8000/health");
      const data = await res.json();
      setMessage(data.message);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Oura Integration</h1>
      <button onClick={loginWithOura}>
        Connect Oura Ring
      </button>
      <button onClick={healthCheckBackend}>
        Health Check Backend
      </button>
      <p>{message}</p>
    </div>
  );
}

export default App;