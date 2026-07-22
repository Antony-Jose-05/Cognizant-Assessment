import React, { Component } from "react";

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = { entryCount: 0, exitCount: 0 };
  }

  updateEntry = () => {
    this.setState((state) => ({ entryCount: state.entryCount + 1 }));
  };

  updateExit = () => {
    this.setState((state) => ({ exitCount: state.exitCount + 1 }));
  };

  render() {
    return (
      <div>
        <h2>Entry Count: {this.state.entryCount}</h2>
        <button onClick={this.updateEntry}>Login</button>
        <h2>Exit Count: {this.state.exitCount}</h2>
        <button onClick={this.updateExit}>Exit</button>
      </div>
    );
  }
}
