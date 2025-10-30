import { useEffect } from "react";

function App() {
  useEffect(() => {
    fetch("https://localhost:4433/")
      .then(res => res.text())
      .then(data => console.log("Backend says:", data))
      .catch(err => console.error(err));
  }, []);

  return (
    <h1>🔒 React Frontend Running Securely Over HTTPS</h1>
  );
}

export default App;
