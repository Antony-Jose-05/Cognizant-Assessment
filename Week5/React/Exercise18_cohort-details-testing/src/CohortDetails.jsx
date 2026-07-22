export default function CohortDetails({ cohort }) {
  return (
    <div data-testid="cohort-card" data-cohort-code={cohort.code}>
      <h3>{cohort.code}</h3>
      <p>{cohort.title}</p>
      <p>{cohort.mentor}</p>
    </div>
  );
}
