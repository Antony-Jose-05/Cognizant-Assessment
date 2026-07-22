import CohortDetails from "./CohortDetails";
import { cohortData } from "./Cohort";

export default function App() {
  return <CohortDetails cohort={cohortData[0]} />;
}
