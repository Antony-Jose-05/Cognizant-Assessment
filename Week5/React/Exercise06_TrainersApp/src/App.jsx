import { BrowserRouter, Link, Navigate, Route, Routes, useParams } from "react-router-dom";
import { trainers } from "./TrainersMock";

function Home() {
  return <h2>Welcome to the Trainers SPA</h2>;
}

function TrainersList() {
  return (
    <div>
      {trainers.map((trainer) => (
        <p key={trainer.trainerId}>
          <Link to={`/trainers/${trainer.trainerId}`}>{trainer.name}</Link>
        </p>
      ))}
    </div>
  );
}

function TrainerDetails() {
  const { id } = useParams();
  const trainer = trainers.find((entry) => entry.trainerId === id);

  if (!trainer) {
    return <p>Trainer not found</p>;
  }

  return (
    <div>
      <h3>{trainer.name}</h3>
      <p>{trainer.email}</p>
      <p>{trainer.phone}</p>
      <p>{trainer.technology}</p>
      <p>{trainer.skills.join(", ")}</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/home">Home</Link> | <Link to="/trainers">Trainers</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/trainers" element={<TrainersList />} />
        <Route path="/trainers/:id" element={<TrainerDetails />} />
      </Routes>
    </BrowserRouter>
  );
}
