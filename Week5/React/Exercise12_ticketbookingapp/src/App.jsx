import { useState } from "react";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div>
      <button onClick={() => setLoggedIn(true)}>Login</button>
      <button onClick={() => setLoggedIn(false)}>Logout</button>
      {loggedIn ? <h2>User page: Ticket booking enabled</h2> : <h2>Guest page: Browse flights only</h2>}
    </div>
  );
}
