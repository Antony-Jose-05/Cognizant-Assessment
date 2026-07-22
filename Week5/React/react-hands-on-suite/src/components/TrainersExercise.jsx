import { Link, Navigate, Route, Routes, useParams } from "react-router-dom";
import { trainers } from "../data/mockData";

function TrainersHome() {
  return (
    <div className="stack">
      <div className="section-head">
        <p className="eyebrow">Exercise 6</p>
        <h1>TrainersApp</h1>
      </div>
      <div className="panel">
        <h3>Home</h3>
        <p>This SPA demonstrates navigation with React Router and parameterized trainer details.</p>
      </div>
    </div>
  );
}

function TrainersList() {
  return (
    <div className="trainer-card-list">
      {trainers.map((trainer) => (
        <div key={trainer.trainerId} className="trainer-card">
          <h3>
            <Link to={`/exercise-06/trainers/${trainer.trainerId}`}>{trainer.name}</Link>
          </h3>
          <p>{trainer.technology}</p>
          <ul className="inline-list">
            {trainer.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function TrainerDetail() {
  const { id } = useParams();
  const trainer = trainers.find((entry) => entry.trainerId === id);

  if (!trainer) {
    return (
      <div className="detail-card">
        <h3>Trainer not found</h3>
        <p>The trainer id `{id}` does not exist in the mock data.</p>
      </div>
    );
  }

  return (
    <div className="detail-card">
      <h3>{trainer.name}</h3>
      <dl>
        <dt>Trainer ID</dt>
        <dd>{trainer.trainerId}</dd>
        <dt>Email</dt>
        <dd>{trainer.email}</dd>
        <dt>Phone</dt>
        <dd>{trainer.phone}</dd>
        <dt>Stream</dt>
        <dd>{trainer.technology}</dd>
        <dt>Skills</dt>
        <dd>{trainer.skills.join(", ")}</dd>
      </dl>
    </div>
  );
}

export default function TrainersExercise() {
  return (
    <div className="trainer-layout">
      <div className="section-head">
        <p className="eyebrow">Exercise 6</p>
        <h1>Trainers App With Routing</h1>
      </div>
      <div className="trainer-nav">
        <Link className="button ghost" to="/exercise-06/home">
          Home
        </Link>
        <Link className="button ghost" to="/exercise-06/trainers">
          Trainers List
        </Link>
      </div>
      <Routes>
        <Route index element={<Navigate to="home" replace />} />
        <Route path="home" element={<TrainersHome />} />
        <Route path="trainers" element={<TrainersList />} />
        <Route path="trainers/:id" element={<TrainerDetail />} />
      </Routes>
    </div>
  );
}
