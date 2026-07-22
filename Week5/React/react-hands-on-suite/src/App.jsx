import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import {
  Exercise01Welcome,
  Exercise02StudentPortal,
  Exercise03ScoreCalculator,
  Exercise04BlogApp,
  Exercise05CohortDashboard,
  Exercise07ShoppingApp,
  Exercise08CounterApp,
  Exercise09CricketApp
} from "./exercises/fundamentals";
import {
  Exercise10OfficeSpaceRental,
  Exercise11EventExamples,
  Exercise12TicketBooking,
  Exercise13BloggerApp
} from "./exercises/jsxAndEvents";
import {
  Exercise14EmployeeTheme,
  Exercise15TicketRaising,
  Exercise16MailRegister,
  Exercise17FetchUser,
  Exercise18CohortTesting,
  Exercise19GitClientApp
} from "./exercises/formsAndApi";
import TrainersExercise from "./components/TrainersExercise";

const exercises = [
  { path: "exercise-01", label: "01 Welcome", title: "Exercise 1: My First React", element: <Exercise01Welcome /> },
  { path: "exercise-02", label: "02 StudentApp", title: "Exercise 2: Student Management Portal", element: <Exercise02StudentPortal /> },
  { path: "exercise-03", label: "03 Score", title: "Exercise 3: Score Calculator", element: <Exercise03ScoreCalculator /> },
  { path: "exercise-04", label: "04 BlogApp", title: "Exercise 4: Lifecycle Blog App", element: <Exercise04BlogApp /> },
  { path: "exercise-05", label: "05 Cohorts", title: "Exercise 5: Styled Cohort Dashboard", element: <Exercise05CohortDashboard /> },
  { path: "exercise-06/*", label: "06 Trainers", title: "Exercise 6: React Router Trainers App", element: <TrainersExercise /> },
  { path: "exercise-07", label: "07 Shopping", title: "Exercise 7: Shopping App", element: <Exercise07ShoppingApp /> },
  { path: "exercise-08", label: "08 Counter", title: "Exercise 8: Counter App", element: <Exercise08CounterApp /> },
  { path: "exercise-09", label: "09 Cricket", title: "Exercise 9: ES6 Cricket App", element: <Exercise09CricketApp /> },
  { path: "exercise-10", label: "10 Office", title: "Exercise 10: Office Space Rental", element: <Exercise10OfficeSpaceRental /> },
  { path: "exercise-11", label: "11 Events", title: "Exercise 11: Event Examples", element: <Exercise11EventExamples /> },
  { path: "exercise-12", label: "12 Tickets", title: "Exercise 12: Ticket Booking", element: <Exercise12TicketBooking /> },
  { path: "exercise-13", label: "13 Blogger", title: "Exercise 13: Blogger App", element: <Exercise13BloggerApp /> },
  { path: "exercise-14", label: "14 Context", title: "Exercise 14: Theme Context", element: <Exercise14EmployeeTheme /> },
  { path: "exercise-15", label: "15 Complaints", title: "Exercise 15: Ticket Raising Form", element: <Exercise15TicketRaising /> },
  { path: "exercise-16", label: "16 Mail", title: "Exercise 16: Form Validation", element: <Exercise16MailRegister /> },
  { path: "exercise-17", label: "17 Fetch User", title: "Exercise 17: Random User Fetch", element: <Exercise17FetchUser /> },
  { path: "exercise-18", label: "18 Testing", title: "Exercise 18: Cohort Unit Testing", element: <Exercise18CohortTesting /> },
  { path: "exercise-19", label: "19 Git Client", title: "Exercise 19: Mocked Git Client", element: <Exercise19GitClientApp /> }
];

function ExerciseHome() {
  return (
    <section>
      <div className="hero">
        <div>
          <p className="eyebrow">Week 5</p>
          <h1>React Hands-On Suite</h1>
          <p className="lede">
            All 19 React exercises are implemented in one workspace and exposed as individual routes.
          </p>
        </div>
        <div className="hero-note">
          <strong>Test files included:</strong>
          <span>`CohortDetails.test.jsx` and `GitClient.test.js`</span>
        </div>
      </div>
      <div className="exercise-grid">
        {exercises.map((exercise) => (
          <NavLink key={exercise.path} className="exercise-card" to={`/${exercise.path.replace("/*", "")}`}>
            <span>{exercise.label}</span>
            <strong>{exercise.title}</strong>
          </NavLink>
        ))}
      </div>
    </section>
  );
}

function Layout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-head">
          <p className="eyebrow">Cognizant Assessment</p>
          <h2>Week 5</h2>
          <p>React exercises</p>
        </div>
        <nav className="sidebar-nav">
          <NavLink className="nav-link" to="/">
            Overview
          </NavLink>
          {exercises.map((exercise) => (
            <NavLink
              key={exercise.path}
              className="nav-link"
              to={`/${exercise.path.replace("/*", "")}`}
            >
              {exercise.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="content-panel">
        <Routes>
          <Route path="/" element={<ExerciseHome />} />
          {exercises.map((exercise) => (
            <Route key={exercise.path} path={exercise.path} element={exercise.element} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return <Layout />;
}
