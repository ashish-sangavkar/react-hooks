import useFetch from "./fetchDataFromApiHook/useFetch";

interface Employee{
    employeeId:number,
    employeeName:string,
    emailId:string
}
const Employees = () =>{

    const {data, loading} = useFetch<Employee[]>('https://localhost:7037/api/employee');

    if(loading){
        return(
            <h1>loading...</h1>
        )
    }
    return(
        <div>
            <ul>
                {data?.map((employee)=>{
                    return(
                        <li key={employee.employeeId}>
                            {employee.employeeName}-{employee.emailId}
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}

export default Employees;