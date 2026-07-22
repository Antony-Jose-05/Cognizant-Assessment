import React, { Component } from "react";
import CohortDetails from "../components/CohortDetails";
import { cartItems, cohorts, cricketPlayers, ranjiPlayers, t20Players } from "../data/mockData";

export function Exercise01Welcome() {
  return (
    <div className="stack">
      <div className="section-head">
        <p className="eyebrow">Exercise 1</p>
        <h1>Welcome to the first session of React</h1>
      </div>
      <div className="panel">
        <p>The original `myfirstreact` exercise is represented here as the first route of the suite.</p>
      </div>
    </div>
  );
}

class Home extends Component {
  render() {
    return (
      <div className="card">
        <h3>Home</h3>
        <p>Welcome to the Home page of Student Management Portal.</p>
      </div>
    );
  }
}

class About extends Component {
  render() {
    return (
      <div className="card">
        <h3>About</h3>
        <p>Welcome to the About page of the Student Management Portal.</p>
      </div>
    );
  }
}

class Contact extends Component {
  render() {
    return (
      <div className="card">
        <h3>Contact</h3>
        <p>Welcome to the Contact page of the Student Management Portal.</p>
      </div>
    );
  }
}

export function Exercise02StudentPortal() {
  return (
    <div className="stack">
      <div className="section-head">
        <p className="eyebrow">Exercise 2</p>
        <h1>StudentApp</h1>
      </div>
      <div className="grid-3">
        <Home />
        <About />
        <Contact />
      </div>
    </div>
  );
}

function CalculateScore({ name, school, total, goal }) {
  const average = (total / goal).toFixed(2);

  return (
    <div className="card">
      <h3>{name}</h3>
      <p>School: {school}</p>
      <p>Total Score: {total}</p>
      <p>Subjects Count: {goal}</p>
      <p className="success">Average Score: {average}</p>
    </div>
  );
}

export function Exercise03ScoreCalculator() {
  return (
    <div className="stack">
      <div className="section-head">
        <p className="eyebrow">Exercise 3</p>
        <h1>scorecalculatorapp</h1>
      </div>
      <CalculateScore name="Nithya" school="Cognizant Academy School" total={468} goal={6} />
    </div>
  );
}

class Posts extends Component {
  constructor(props) {
    super(props);
    this.state = {
      posts: [],
      error: ""
    };
  }

  async loadPosts() {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts");
      if (!response.ok) {
        throw new Error("Unable to fetch posts.");
      }
      const posts = await response.json();
      this.setState({ posts: posts.slice(0, 5), error: "" });
    } catch (error) {
      this.setState({
        posts: [
          { id: 1, title: "Fallback post", body: "Remote fetch failed, so local sample content is shown." }
        ],
        error: error.message
      });
    }
  }

  componentDidMount() {
    this.loadPosts();
  }

  componentDidCatch(error) {
    window.alert(`Component error: ${error.message}`);
  }

  render() {
    return (
      <div className="stack">
        {this.state.error && <p className="warning">{this.state.error}</p>}
        {this.state.posts.map((post) => (
          <article className="card" key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </article>
        ))}
      </div>
    );
  }
}

export function Exercise04BlogApp() {
  return (
    <div className="stack">
      <div className="section-head">
        <p className="eyebrow">Exercise 4</p>
        <h1>blogapp</h1>
      </div>
      <Posts />
    </div>
  );
}

export function Exercise05CohortDashboard() {
  return (
    <div className="stack">
      <div className="section-head">
        <p className="eyebrow">Exercise 5</p>
        <h1>Styled Cohort Dashboard</h1>
      </div>
      <div>
        {cohorts.map((cohort) => (
          <CohortDetails key={cohort.code} cohort={cohort} />
        ))}
      </div>
    </div>
  );
}

function Cart({ itemName, price }) {
  return (
    <div className="card">
      <h3>{itemName}</h3>
      <p>Price: Rs. {price}</p>
    </div>
  );
}

class OnlineShopping extends Component {
  render() {
    return (
      <div className="grid-3">
        {cartItems.map((item) => (
          <Cart key={item.itemName} itemName={item.itemName} price={item.price} />
        ))}
      </div>
    );
  }
}

export function Exercise07ShoppingApp() {
  return (
    <div className="stack">
      <div className="section-head">
        <p className="eyebrow">Exercise 7</p>
        <h1>shoppingapp</h1>
      </div>
      <OnlineShopping />
    </div>
  );
}

class CountPeople extends Component {
  constructor(props) {
    super(props);
    this.state = {
      entryCount: 0,
      exitCount: 0
    };
  }

  updateEntry = () => {
    this.setState((state) => ({ entryCount: state.entryCount + 1 }));
  };

  updateExit = () => {
    this.setState((state) => ({ exitCount: state.exitCount + 1 }));
  };

  render() {
    return (
      <div className="grid-2">
        <div className="card">
          <h3>Entry Counter</h3>
          <p className="stat">{this.state.entryCount}</p>
          <button className="primary" onClick={this.updateEntry}>
            Login
          </button>
        </div>
        <div className="card">
          <h3>Exit Counter</h3>
          <p className="stat">{this.state.exitCount}</p>
          <button className="secondary" onClick={this.updateExit}>
            Exit
          </button>
        </div>
      </div>
    );
  }
}

export function Exercise08CounterApp() {
  return (
    <div className="stack">
      <div className="section-head">
        <p className="eyebrow">Exercise 8</p>
        <h1>counterapp</h1>
      </div>
      <CountPeople />
    </div>
  );
}

export function Exercise09CricketApp() {
  const lowScorers = cricketPlayers.filter((player) => player.score < 70);
  const oddTeam = cricketPlayers.filter((_, index) => index % 2 === 0).map(({ name }) => name);
  const evenTeam = cricketPlayers.filter((_, index) => index % 2 === 1).map(({ name }) => name);
  const mergedPlayers = [...t20Players, ...ranjiPlayers];
  const flag = true;

  return (
    <div className="stack">
      <div className="section-head">
        <p className="eyebrow">Exercise 9</p>
        <h1>cricketapp</h1>
      </div>
      <div className="grid-2">
        <div className="card">
          <h3>All Players</h3>
          <ul>
            {cricketPlayers.map((player) => (
              <li key={player.name}>
                {player.name} - {player.score}
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3>Players Below 70</h3>
          <ul>
            {lowScorers.map((player) => (
              <li key={player.name}>{player.name}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3>Odd Team Players</h3>
          <p>{oddTeam.join(", ")}</p>
          <h3>Even Team Players</h3>
          <p>{evenTeam.join(", ")}</p>
        </div>
        <div className="card">
          <h3>Merged Squad</h3>
          <p>{mergedPlayers.join(", ")}</p>
          <p className="success">{flag ? "Flag=true: player analytics visible" : "Flag=false: alternate layout"}</p>
        </div>
      </div>
    </div>
  );
}
