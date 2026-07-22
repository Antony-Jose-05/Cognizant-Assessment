import { useState } from "react";
import GitClient from "./GitClient";

const gitClient = new GitClient();

export default function App() {
  const [repositories, setRepositories] = useState([]);

  const loadRepositories = async () => {
    const data = await gitClient.getRepositories("techiesyed");
    setRepositories(data);
  };

  return (
    <div>
      <button onClick={loadRepositories}>Fetch Repositories</button>
      <ul>
        {repositories.map((repository) => (
          <li key={repository}>{repository}</li>
        ))}
      </ul>
    </div>
  );
}
