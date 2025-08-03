import College from "./College";
const App = () =>{
    const collegeData = [
        {
            name: "Govt Commerce College",
            city: "FSD",
            website:"www.commerece.com",
            students:[
                {
                    name:"Taimoor Ameen",
                    age:20,
                    email:"Taimoor@test.com"
                },
                {
                    name:"Peter",
                    age:20,
                    email:"peter@test.com"
                },
                {
                    name:"Bruce",
                    age:25,
                    email:"bruce@test.com"
                }
            ]
        },
        {
            name:"TIPS College",
            city:"Lahore",
            website:"www.tips.com",
            students:[
                {
                    name:"Taimoor Ameen",
                    age:20,
                    email:"Taimoor@test.com"
                },
                {
                    name:"Peter",
                    age:20,
                    email:"peter@test.com"
                },
                {
                    name:"Bruce",
                    age:25,
                    email:"bruce@test.com"
                }
            ]
        },
        {
            name:"Ummah College",
            city:"FSD",
            website:"www.ummah.com",
            students:[
                {
                    name:"Taimoor Ameen",
                    age:20,
                    email:"Taimoor@test.com"
                },
                {
                    name:"Peter",
                    age:20,
                    email:"peter@test.com"
                },
                {
                    name:"Bruce",
                    age:25,
                    email:"bruce@test.com"
                }
            ]
        },
        {
            name:"KIPS College",
            city:"FSD",
            website:"www.kips.com",
            students:[
                {
                    name:"Taimoor Ameen",
                    age:20,
                    email:"Taimoor@test.com"
                },
                {
                    name:"Peter",
                    age:20,
                    email:"peter@test.com"
                },
                {
                    name:"Bruce",
                    age:25,
                    email:"bruce@test.com"
                }
            ]
        },
        {
            name:"Punjab Colleges",
            city:"Lahore",
            website:"www.punjab.com",
            students:[
                {
                    name:"Taimoor Ameen",
                    age:20,
                    email:"Taimoor@test.com"
                },
                {
                    name:"Peter",
                    age:20,
                    email:"peter@test.com"
                },
                {
                    name:"Bruce",
                    age:25,
                    email:"bruce@test.com"
                }
            ]
        },
        {
            name:"Degree College",
            city:"FSD",
            website:"www.degree.com",
            students:[
                {
                    name:"Taimoor Ameen",
                    age:20,
                    email:"Taimoor@test.com"
                },
                {
                    name:"Peter",
                    age:20,
                    email:"peter@test.com"
                },
                {
                    name:"Bruce",
                    age:25,
                    email:"bruce@test.com"
                }
            ]
        }
    ];
    return( 
    <div>  
        {collegeData.map((college,idx)=>(
            <div key={idx}>
                <College college={college}/>
            </div>
        ))}
    </div>
    );  
}
export default App;