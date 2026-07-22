import { startTransition, useContext, useState } from "react";
import React, { Component } from "react";
import CohortDetails from "../components/CohortDetails";
import ThemeContext from "../context/ThemeContext";
import { cohorts, employees, fallbackUser } from "../data/mockData";
import GitClient from "../services/GitClient";

function EmployeeCard({ employee }) {
  const theme = useContext(ThemeContext);
  const buttonClass = theme === "dark" ? "secondary" : "primary";

  return (
    <div className="card">
      <h3>{employee.name}</h3>
      <p>{employee.role}</p>
      <button className={buttonClass}>View Profile</button>
    </div>
  );
}

function EmployeesList() {
  return (
    <div className="grid-3">
      {employees.map((employee) => (
        <EmployeeCard key={employee.id} employee={employee} />
      ))}
    </div>
  );
}

export function Exercise14EmployeeTheme() {
  const [theme, setTheme] = useState("light");

  return (
    <ThemeContext.Provider value={theme}>
      <div className="stack">
        <div className="section-head">
          <p className="eyebrow">Exercise 14</p>
          <h1>Employee Management Theme Context</h1>
        </div>
        <div className="button-bar">
          <button className="primary" onClick={() => setTheme("light")}>
            Light Theme
          </button>
          <button className="secondary" onClick={() => setTheme("dark")}>
            Dark Theme
          </button>
        </div>
        <EmployeesList />
      </div>
    </ThemeContext.Provider>
  );
}

export function Exercise15TicketRaising() {
  const [employeeName, setEmployeeName] = useState("");
  const [complaint, setComplaint] = useState("");
  const [reference, setReference] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const generatedReference = `REF-${employeeName.slice(0, 3).toUpperCase()}-${Date.now().toString().slice(-5)}`;
    setReference(generatedReference);
    window.alert(`Complaint submitted. Reference number: ${generatedReference}`);
  };

  return (
    <div className="stack">
      <div className="section-head">
        <p className="eyebrow">Exercise 15</p>
        <h1>ticketraisingapp</h1>
      </div>
      <div className="panel">
        <form onSubmit={handleSubmit}>
          <label>
            Employee Name
            <input value={employeeName} onChange={(event) => setEmployeeName(event.target.value)} required />
          </label>
          <label>
            Complaint
            <textarea value={complaint} onChange={(event) => setComplaint(event.target.value)} required />
          </label>
          <button className="primary" type="submit">
            Submit Complaint
          </button>
        </form>
        {reference && <p className="success">Reference Number: {reference}</p>}
      </div>
    </div>
  );
}

export function Exercise16MailRegister() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (nextForm) => {
    const nextErrors = {};

    if (nextForm.name.trim().length < 5) {
      nextErrors.name = "Name should have at least 5 characters.";
    }
    if (!(nextForm.email.includes("@") && nextForm.email.includes("."))) {
      nextErrors.email = "Email should contain @ and .";
    }
    if (nextForm.password.length < 8) {
      nextErrors.password = "Password should have at least 8 characters.";
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const nextForm = { ...form, [event.target.name]: event.target.value };
    setForm(nextForm);
    setErrors(validate(nextForm));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
  };

  return (
    <div className="stack">
      <div className="section-head">
        <p className="eyebrow">Exercise 16</p>
        <h1>mailregisterapp</h1>
      </div>
      <div className="panel">
        <form onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" value={form.name} onChange={handleChange} />
            {errors.name && <span className="error">{errors.name}</span>}
          </label>
          <label>
            Email
            <input name="email" value={form.email} onChange={handleChange} />
            {errors.email && <span className="error">{errors.email}</span>}
          </label>
          <label>
            Password
            <input name="password" type="password" value={form.password} onChange={handleChange} />
            {errors.password && <span className="error">{errors.password}</span>}
          </label>
          <button className="primary" type="submit">
            Register
          </button>
        </form>
        {submitted && <p className="success">Registration successful.</p>}
      </div>
    </div>
  );
}

class GetUser extends Component {
  constructor(props) {
    super(props);
    this.state = {
      user: null,
      error: ""
    };
  }

  async componentDidMount() {
    try {
      const response = await fetch("https://api.randomuser.me/");
      if (!response.ok) {
        throw new Error("Failed to load user details.");
      }
      const data = await response.json();
      this.setState({ user: data.results[0], error: "" });
    } catch (error) {
      this.setState({ user: fallbackUser, error: error.message });
    }
  }

  render() {
    const { user, error } = this.state;

    return (
      <div className="panel">
        <h3>Random User</h3>
        {error && <p className="warning">{error}</p>}
        {user ? (
          <div className="row">
            <img className="office-image" src={user.picture.large} alt={user.name.first} style={{ maxWidth: 180 }} />
            <div>
              <p>Title: {user.name.title}</p>
              <p>First Name: {user.name.first}</p>
            </div>
          </div>
        ) : (
          <p>Loading user data...</p>
        )}
      </div>
    );
  }
}

export function Exercise17FetchUser() {
  return (
    <div className="stack">
      <div className="section-head">
        <p className="eyebrow">Exercise 17</p>
        <h1>fetchuserapp</h1>
      </div>
      <GetUser />
    </div>
  );
}

export function Exercise18CohortTesting() {
  return (
    <div className="stack">
      <div className="section-head">
        <p className="eyebrow">Exercise 18</p>
        <h1>CohortDetails Unit Testing</h1>
      </div>
      <p>Test file: `src/__tests__/CohortDetails.test.jsx`</p>
      <div>
        {cohorts.map((cohort) => (
          <CohortDetails key={cohort.code} cohort={cohort} />
        ))}
      </div>
    </div>
  );
}

export function Exercise19GitClientApp() {
  const [username, setUsername] = useState("techiesyed");
  const [repositories, setRepositories] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const gitClient = new GitClient();

  const loadRepositories = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await gitClient.getRepositories(username);
      startTransition(() => {
        setRepositories(data);
      });
    } catch (err) {
      setError("Unable to load repositories right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="stack">
      <div className="section-head">
        <p className="eyebrow">Exercise 19</p>
        <h1>gitclientapp</h1>
      </div>
      <div className="panel">
        <div className="row">
          <input value={username} onChange={(event) => setUsername(event.target.value)} />
          <button className="primary" onClick={loadRepositories}>
            Fetch Repositories
          </button>
        </div>
        {loading && <p>Loading repositories...</p>}
        {error && <p className="error">{error}</p>}
        <ul>
          {repositories.map((repository) => (
            <li key={repository}>{repository}</li>
          ))}
        </ul>
      </div>
      <p>Test file: `src/__tests__/GitClient.test.js`</p>
    </div>
  );
}
