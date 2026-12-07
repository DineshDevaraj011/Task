import  { useState } from "react";
import type { FormEvent } from "react";

interface EmployeeFormProps {
  onAdd: (employee: {
    name: string;
    department: string;
    email: string;
    salary: number;
  }) => void;
}

function EmployeeForm({ onAdd }: EmployeeFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [salary, setSalary] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name || !email || !department || !salary) {
      alert("fill the All field");
      return;
    }
    onAdd({
      name,
      email,
      department,
      salary: Number(salary),
    });
    setName("");
    setEmail("");
    setDepartment("");
    setSalary("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="ENTER THE NAME"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="text"
        placeholder="enter your Department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      />
      <input
        type="text"
        placeholder="enter your salary"
        value={salary}
        onChange={(e) => setSalary(e.target.value)}
      />
      <button type="submit">add Employee</button>
    </form>
  );
}
export default EmployeeForm;
