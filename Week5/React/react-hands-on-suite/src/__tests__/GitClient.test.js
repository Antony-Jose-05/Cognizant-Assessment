import { describe, expect, test, vi } from "vitest";
import axios from "axios";
import GitClient from "../services/GitClient";

vi.mock("axios");

describe("Git Client Tests", () => {
  test("should return repository names for techiesyed", async () => {
    axios.get.mockResolvedValue({
      data: [{ name: "react-demo" }, { name: "git-lab" }]
    });

    const client = new GitClient();
    const repositories = await client.getRepositories("techiesyed");

    expect(axios.get).toHaveBeenCalledWith("https://api.github.com/users/techiesyed/repos");
    expect(repositories).toEqual(["react-demo", "git-lab"]);
  });
});
