import React, { Component } from "react";
import Post from "./Post";

export default class Posts extends Component {
  constructor(props) {
    super(props);
    this.state = { posts: [] };
  }

  async loadPosts() {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await response.json();
      this.setState({ posts: data.slice(0, 5) });
    } catch (error) {
      this.setState({
        posts: [new Post(1, "Fallback post", "Remote fetch failed, so fallback content is shown.")]
      });
    }
  }

  componentDidMount() {
    this.loadPosts();
  }

  componentDidCatch(error) {
    window.alert(error.message);
  }

  render() {
    return (
      <div>
        {this.state.posts.map((post) => (
          <article key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </article>
        ))}
      </div>
    );
  }
}
