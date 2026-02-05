import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    company: "",
    skills: ""
  });

  const [letter, setLetter] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setLetter("Generating... ");

    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      setLetter(data.letter || "No letter generated");
    } catch (err) {
      setLetter(" Error generating cover letter");
    } finally {
      setLoading(false);
    }
  }

  function copyText() {
    navigator.clipboard.writeText(letter);
    alert("Copied to clipboard!");
  }

  return (
    <div className="container">
      <h1>AI Cover Letter Generator</h1>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Candidate Name" onChange={handleChange} required />
        <input name="role" placeholder="Job Role" onChange={handleChange} required />
        <input name="company" placeholder="Company Name" onChange={handleChange} required />
        <textarea name="skills" placeholder="Key Skills" onChange={handleChange} required />

        <button type="submit" disabled={loading}>
          {loading ? "Generating... Wait for a few sec" : "Generate"}
        </button>
      </form>

      {letter && (
        <div className="output">
          <textarea value={letter} readOnly />
          <button onClick={copyText}>Copy</button>
        </div>
      )}
    </div>
  );
}

export default App;



