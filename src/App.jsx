import { useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";

function App() {

  const [employees, setEmployees] = useState([]);

  const [search, setSearch] = useState("");

  const addEmployee = (employee) => {
    setEmployees([...employees, employee]);
  };

  const deleteEmployee = (id) => {
    setEmployees(
      employees.filter((emp) => emp.id !== id)
    );
  };

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <h1>Employee Manager</h1>

      <input
        type="text"
        placeholder="Search Employee"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <EmployeeForm addEmployee={addEmployee} />

      <EmployeeList
        employees={filteredEmployees}
        deleteEmployee={deleteEmployee}
      />

    </div>
  );
}

export default App;
