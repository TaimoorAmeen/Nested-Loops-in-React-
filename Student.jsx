function Student({students}){
    return(
        <div>  
            {students.map((student,index)=>(
                    <ul key={index}>
                        <li><h3>Name: {student.name}</h3></li>
                        <li><h3>Email: {student.email}</h3></li>
                        <li><h3>Age: {student.age}</h3></li>
                    </ul>
            ))}
        </div>
    )
}
export default Student;