export default function CalculateScore({ name, school, total, goal }) {
  const average = (total / goal).toFixed(2);

  return (
    <div className="score-card">
      <h2>{name}</h2>
      <p>School: {school}</p>
      <p>Total Score: {total}</p>
      <p>Average Score: {average}</p>
    </div>
  );
}
