import React, { Component } from "react";

export default class Getuser extends Component {
  constructor(props) {
    super(props);
    this.state = { user: null };
  }

  async componentDidMount() {
    try {
      const response = await fetch("https://api.randomuser.me/");
      const data = await response.json();
      this.setState({ user: data.results[0] });
    } catch (error) {
      this.setState({
        user: {
          picture: { large: "https://randomuser.me/api/portraits/women/68.jpg" },
          name: { title: "Ms", first: "Alicia" }
        }
      });
    }
  }

  render() {
    const { user } = this.state;
    if (!user) return <p>Loading user...</p>;

    return (
      <div>
        <img src={user.picture.large} alt={user.name.first} width="160" />
        <p>{user.name.title}</p>
        <p>{user.name.first}</p>
      </div>
    );
  }
}
