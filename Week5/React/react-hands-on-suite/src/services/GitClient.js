import axios from "axios";

export default class GitClient {
  async getRepositories(username = "techiesyed") {
    const response = await axios.get(`https://api.github.com/users/${username}/repos`);
    return response.data.map((repository) => repository.name);
  }
}
