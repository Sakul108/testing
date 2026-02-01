import React from 'react'
// import fruits from "../data/mockfruits"
import students from '../data/mockstudents'

function Sneakers() {
   console.log(students)

    // {} return type dinu parxa
    // () return type
  return (
    // <div>


    //   {fruits.map((fruit) => 
      
    //   (<div key={fruit.id}>

    //   <p> This is the details of fruits </p>
    //   <p> {fruit.id}</p>
    //   <p> {fruit.name} </p>


    //   </div>)
    



    //     )}  </div>
    
    <div>
    {students.map ((student) => 
    (<div key = {student.id}>

        <p> This is the details of students</p>
        <p> {student.name}</p>
        <p>{student.address}</p>

        </div>)
    )}

    </div>

   

    
  )
}

export default Sneakers
