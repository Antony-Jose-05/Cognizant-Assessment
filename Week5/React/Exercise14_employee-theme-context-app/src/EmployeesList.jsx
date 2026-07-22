import EmployeeCard from "./EmployeeCard";

const employees = [
  { id: 1, name: "Asha", role: "Developer" },
  { id: 2, name: "Bharath", role: "QA Engineer" }
];

export default function EmployeesList() {
  return (
    <div>
      {employees.map((employee) => (
        <EmployeeCard key={employee.id} employee={employee} />
      ))}
    </div>
  );
}
