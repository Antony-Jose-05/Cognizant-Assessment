const players = [
  { name: "Gill", score: 84 },
  { name: "Rohit", score: 61 },
  { name: "Virat", score: 93 },
  { name: "Rahul", score: 49 },
  { name: "Ishan", score: 38 },
  { name: "Pandya", score: 71 },
  { name: "Jadeja", score: 45 },
  { name: "Kuldeep", score: 18 },
  { name: "Shami", score: 12 },
  { name: "Siraj", score: 9 },
  { name: "Bumrah", score: 16 }
];

export default function App() {
  const below70 = players.filter((player) => player.score < 70);
  const oddTeam = players.filter((_, index) => index % 2 === 0).map((player) => player.name);
  const evenTeam = players.filter((_, index) => index % 2 === 1).map((player) => player.name);
  const mergedPlayers = [...["Surya", "Tilak", "Rinku"], ...["Sarfaraz", "Patidar", "Jurel"]];

  return (
    <div>
      <h2>Players Below 70</h2>
      <p>{below70.map((player) => player.name).join(", ")}</p>
      <h2>Odd Team</h2>
      <p>{oddTeam.join(", ")}</p>
      <h2>Even Team</h2>
      <p>{evenTeam.join(", ")}</p>
      <h2>Merged Players</h2>
      <p>{mergedPlayers.join(", ")}</p>
    </div>
  );
}
