import { useState } from "react";

export default function App() {
  const [section, setSection] = useState("book");

  return (
    <div>
      <button onClick={() => setSection("book")}>Book Details</button>
      <button onClick={() => setSection("blog")}>Blog Details</button>
      <button onClick={() => setSection("course")}>Course Details</button>
      {section === "book" && <h3>Book Details: Clean Code</h3>}
      {section === "blog" ? <h3>Blog Details: React patterns for forms</h3> : null}
      {section === "course" && <h3>Course Details: Java FSE</h3>}
    </div>
  );
}
