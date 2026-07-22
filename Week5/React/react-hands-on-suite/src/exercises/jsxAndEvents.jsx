import { useState } from "react";
import { blogs, books, courses, officeSpaces } from "../data/mockData";

export function Exercise10OfficeSpaceRental() {
  return (
    <div className="stack">
      <div className="section-head">
        <p className="eyebrow">Exercise 10</p>
        <h1>officespacerentalapp</h1>
      </div>
      <div className="grid-3">
        {officeSpaces.map((office) => (
          <div className="card" key={office.id}>
            <h3>{office.name}</h3>
            <img className="office-image" src={office.image} alt={office.name} />
            <p style={{ color: office.rent < 60000 ? "red" : "green", fontWeight: 700 }}>
              Rent: Rs. {office.rent}
            </p>
            <p>Address: {office.address}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CurrencyConvertor() {
  const [inr, setInr] = useState(90);
  const [eur, setEur] = useState("");

  const handleSubmit = () => {
    setEur((Number(inr) / 90).toFixed(2));
  };

  return (
    <div className="card">
      <h3>CurrencyConvertor</h3>
      <label>
        INR
        <input type="number" value={inr} onChange={(event) => setInr(event.target.value)} />
      </label>
      <button className="primary" onClick={handleSubmit}>
        Convert
      </button>
      {eur && <p className="success">EUR: {eur}</p>}
    </div>
  );
}

export function Exercise11EventExamples() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("Interact with the buttons to see event output.");

  const sayHello = (text) => setMessage(`Hello! ${text}`);
  const sayWelcome = (text) => setMessage(text);
  const onPress = () => setMessage("I was clicked");

  const handleIncrement = () => {
    setCount((value) => value + 1);
    sayHello("Counter increased");
  };

  const handleDecrement = () => {
    setCount((value) => value - 1);
    setMessage("Counter decreased");
  };

  return (
    <div className="stack">
      <div className="section-head">
        <p className="eyebrow">Exercise 11</p>
        <h1>eventexamplesapp</h1>
      </div>
      <div className="grid-2">
        <div className="card">
          <p className="stat">{count}</p>
          <div className="button-bar">
            <button className="primary" onClick={handleIncrement}>
              Increment
            </button>
            <button className="secondary" onClick={handleDecrement}>
              Decrement
            </button>
            <button className="ghost" onClick={() => sayWelcome("Welcome to React events")}>
              Say Welcome
            </button>
            <button className="ghost" onClick={onPress}>
              OnPress
            </button>
          </div>
          <p>{message}</p>
        </div>
        <CurrencyConvertor />
      </div>
    </div>
  );
}

function GuestPage() {
  return (
    <div className="card">
      <h3>Guest User</h3>
      <p>Guests can browse flight details but cannot book tickets yet.</p>
    </div>
  );
}

function UserPage() {
  return (
    <div className="card">
      <h3>Logged In User</h3>
      <p>Welcome back. You can now book tickets for the listed flights.</p>
    </div>
  );
}

export function Exercise12TicketBooking() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div className="stack">
      <div className="section-head">
        <p className="eyebrow">Exercise 12</p>
        <h1>ticketbookingapp</h1>
      </div>
      <div className="button-bar">
        <button className="primary" onClick={() => setLoggedIn(true)}>
          Login
        </button>
        <button className="secondary" onClick={() => setLoggedIn(false)}>
          Logout
        </button>
      </div>
      {loggedIn ? <UserPage /> : <GuestPage />}
    </div>
  );
}

function BookDetails() {
  return (
    <div className="card">
      <h3>Book Details</h3>
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.title} by {book.author}
          </li>
        ))}
      </ul>
    </div>
  );
}

function BlogDetails() {
  return (
    <div className="card">
      <h3>Blog Details</h3>
      <ul>
        {blogs.map((blog) => (
          <li key={blog.id}>
            {blog.title} by {blog.author}
          </li>
        ))}
      </ul>
    </div>
  );
}

function CourseDetails() {
  return (
    <div className="card">
      <h3>Course Details</h3>
      <ul>
        {courses.map((course) => (
          <li key={course.id}>
            {course.title} - {course.duration}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Exercise13BloggerApp() {
  const [activeView, setActiveView] = useState("books");
  let currentBlock = null;

  if (activeView === "books") {
    currentBlock = <BookDetails />;
  } else if (activeView === "blogs") {
    currentBlock = <BlogDetails />;
  } else {
    currentBlock = <CourseDetails />;
  }

  return (
    <div className="stack">
      <div className="section-head">
        <p className="eyebrow">Exercise 13</p>
        <h1>bloggerapp</h1>
      </div>
      <div className="button-bar">
        <button className="ghost" onClick={() => setActiveView("books")}>
          Show Books
        </button>
        <button className="ghost" onClick={() => setActiveView("blogs")}>
          Show Blogs
        </button>
        <button className="ghost" onClick={() => setActiveView("courses")}>
          Show Courses
        </button>
      </div>
      {activeView === "books" && <p className="pill">Conditional rendering with &&</p>}
      {activeView === "blogs" ? <p className="pill">Conditional rendering with ternary</p> : null}
      {currentBlock}
    </div>
  );
}
