import type { Employee } from "../types/Employee";
import EmployeeCard from "./EmployeeCard";


interface EmployeeListProps{
    employees:Employee[],
    onDelete:(id:number)=>void;
}
function EmployeeList({employees,onDelete}:EmployeeListProps){
        return(
 <div className="employee-list">

            {employees.length === 0 ? (
                <p>No employees found</p>
            ) : (

                employees.map((employee) => (

                    <EmployeeCard
                        key={employee.id}
                        employee={employee}
                        onDelete={onDelete}
                    />

                ))

            )}

        </div>
        )
}
export default EmployeeList;