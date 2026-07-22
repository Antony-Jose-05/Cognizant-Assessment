import styles from "./CohortDetails.module.css";

export default function CohortDetails({ cohort }) {
  const headingStyle = {
    color: cohort.status === "ongoing" ? "green" : "blue"
  };

  return (
    <div className={styles.box} data-cohort-code={cohort.code} data-testid="cohort-card">
      <h3 style={headingStyle}>{cohort.code}</h3>
      <dl>
        <dt>Track</dt>
        <dd>{cohort.title}</dd>
        <dt>Status</dt>
        <dd>{cohort.status}</dd>
        <dt>Start Date</dt>
        <dd>{cohort.startDate}</dd>
        <dt>Mentor</dt>
        <dd>{cohort.mentor}</dd>
      </dl>
    </div>
  );
}
