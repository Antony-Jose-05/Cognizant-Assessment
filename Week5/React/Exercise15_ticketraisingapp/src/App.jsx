import { useState } from "react";

export default function App() {
  const [employeeName, setEmployeeName] = useState("");
  const [complaint, setComplaint] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const reference = `REF-${employeeName.slice(0, 3).toUpperCase()}-${Date.now().toString().slice(-5)}`;
    window.alert(`Complaint submitted. Reference number: ${reference}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={employeeName} onChange={(event) => setEmployeeName(event.target.value)} placeholder="Employee name" />
      <textarea value={complaint} onChange={(event) => setComplaint(event.target.value)} placeholder="Complaint" />
      <button type="submit">Submit Complaint</button>
    </form>
  );
}
