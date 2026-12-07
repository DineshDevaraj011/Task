import type { Employee } from "../types/Employee";


interface EmployeeCardProps{
    employee:Employee,
    onDelete:(id:number)=>void;
}

function EmployeeCard ({employee,onDelete}:EmployeeCardProps){
    return(
        <div className="employee-Card">
            <h3>{employee.name}</h3>
            <p>{employee.department}</p>
            <p>{employee.email}</p>
            <p>{employee.salary}</p>

            <button onClick={()=> onDelete(employee.id)}>
            submit
            </button>

        </div>
    )
}
export default EmployeeCard;