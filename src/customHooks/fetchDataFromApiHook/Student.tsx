
import useFetch from "./useFetch";


interface Student{
    rollno:number,
    name:string,
    class:string,
    mobile:number
}
const Student = () =>{

    const {data} = useFetch<Student[]>("../student.json");
    return(
        <div>
            <ul>
                {data?.map((student)=>{

                    return(
                    <li key={student.rollno}>
                        {student.name}-{student.class}-{student.mobile}
                    </li>
                    )
                })}
            </ul>
        </div>
    )
}

export default Student;