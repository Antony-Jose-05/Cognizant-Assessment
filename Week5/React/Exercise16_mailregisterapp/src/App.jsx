import { useState } from "react";

export default function App() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});

  const validate = (nextForm) => {
    const nextErrors = {};
    if (nextForm.name.length < 5) nextErrors.name = "Name should have at least 5 characters.";
    if (!(nextForm.email.includes("@") && nextForm.email.includes("."))) nextErrors.email = "Email should have @ and .";
    if (nextForm.password.length < 8) nextErrors.password = "Password should have at least 8 characters.";
    return nextErrors;
  };

  const handleChange = (event) => {
    const nextForm = { ...form, [event.target.name]: event.target.value };
    setForm(nextForm);
    setErrors(validate(nextForm));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setErrors(validate(form));
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
      {errors.name && <p>{errors.name}</p>}
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
      {errors.email && <p>{errors.email}</p>}
      <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" />
      {errors.password && <p>{errors.password}</p>}
      <button type="submit">Register</button>
    </form>
  );
}
