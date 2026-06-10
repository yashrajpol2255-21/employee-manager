function EmployeeList({ employees, deleteEmployee }) {

  if (employees.length === 0) {
    return <h3>No Employees Found</h3>;
  }

  return (
    <div>
      {employees.map((employee) => (
        <div key={employee.id}>
          <h3>{employee.name}</h3>
          <p>{employee.department}</p>

          <button
            onClick={() => deleteEmployee(employee.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default EmployeeList;