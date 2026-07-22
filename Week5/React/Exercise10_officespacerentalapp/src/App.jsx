const officeSpaces = [
  { name: "Skyline Hub", rent: 55000, address: "MG Road, Bengaluru" },
  { name: "Velocity Towers", rent: 72000, address: "OMR, Chennai" },
  { name: "Harbor Workspace", rent: 91000, address: "HITEC City, Hyderabad" }
];

export default function App() {
  return (
    <div>
      <h1>Office Space Rental</h1>
      {officeSpaces.map((office) => (
        <div key={office.name}>
          <h3>{office.name}</h3>
          <p style={{ color: office.rent < 60000 ? "red" : "green" }}>Rent: Rs. {office.rent}</p>
          <p>Address: {office.address}</p>
        </div>
      ))}
    </div>
  );
}
