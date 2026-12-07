
import { useState } from "react";
import type { Employee } from "./types/Employee";

import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";

function App() {

    const [employees, setEmployees] = useState<Employee[]>([
        {
            id: 1,
            name: "Dinesh",
            email: "dinesh@gmail.com",
            department: "IT",
            salary: 30000
        },
        {
            id: 2,
            name: "Arun",
            email: "arun@gmail.com",
            department: "HR",
            salary: 25000
        }
    ]);

    // Add Employee
    const addEmployee = (employeeData: Omit<Employee, "id">): void => {

        const newEmployee: Employee = {
            id: Date.now(),
            ...employeeData
        };

        setEmployees((prevEmployees) => [
            ...prevEmployees,
            newEmployee
        ]);
    };

    // Delete Employee
    const deleteEmployee = (id: number): void => {

        setEmployees((prevEmployees) =>
            prevEmployees.filter((employee) => employee.id !== id)
        );
    };

    return (
        <div className="container">

            <h1>Employee Management System</h1>

            <EmployeeForm onAdd={addEmployee} />

            <h2>Employee List</h2>

            <EmployeeList
                employees={employees}
                onDelete={deleteEmployee}
            />

        </div>
    );
}

export default App;
