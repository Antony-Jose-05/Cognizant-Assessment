import styles from "./CohortDetails.module.css";

export default function CohortDetails({ cohort }) {
  return (
    <div className={styles.box}>
      <h3 style={{ color: cohort.status === "ongoing" ? "green" : "blue" }}>{cohort.code}</h3>
      <dl>
        <dt>Track</dt>
        <dd>{cohort.title}</dd>
        <dt>Status</dt>
        <dd>{cohort.status}</dd>
        <dt>Mentor</dt>
        <dd>{cohort.mentor}</dd>
      </dl>
    </div>
  );
}
