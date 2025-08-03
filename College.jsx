import Student from "./Student";
function College({college}){
    
    return(
        <div style={{
            backgroundColor: "#ccc",
            padding: "20px",
            borderBottom: "2px solid black",
            margin: "20px",
            borderRadius: "10px"
        }}>
            <h2>Collge Name:{college.name}</h2>
            <h2>Location: {college.city}</h2>
            <h2>Website: {college.website}</h2>
            <br /><br /><br />
            <h1>Students</h1>
            <Student students={college.students}/>
        </div>
    )
}
export default College;