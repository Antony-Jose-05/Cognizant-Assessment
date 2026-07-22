import CohortDetails from "./CohortDetails";

const cohorts = [
  { code: "INTADMDF10", title: "Java FSE", status: "ongoing", startDate: "2026-07-01", mentor: "Malarvizhi" },
  { code: "ADM21JF014", title: "React Upskilling", status: "completed", startDate: "2026-05-10", mentor: "Karthik" }
];

export default function App() {
  return (
    <div>
      {cohorts.map((cohort) => (
        <CohortDetails key={cohort.code} cohort={cohort} />
      ))}
    </div>
  );
}
