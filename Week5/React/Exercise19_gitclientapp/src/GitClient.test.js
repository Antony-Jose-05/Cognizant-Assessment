import axios from "axios";
import GitClient from "./GitClient";

jest.mock("axios");

describe("Git Client Tests", () => {
  test("should return repository names for techiesyed", async () => {
    axios.get.mockResolvedValue({
      data: [{ name: "react-demo" }, { name: "git-lab" }]
    });

    const gitClient = new GitClient();
    const repositories = await gitClient.getRepositories("techiesyed");
    expect(repositories).toEqual(["react-demo", "git-lab"]);
  });
});
