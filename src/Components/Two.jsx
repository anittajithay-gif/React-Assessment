import React from 'react'
import { useState } from 'react'

function Two() {
    const[employee,setEmployee]=useState([
        {id:1,name:"Arun"},{id:2,name:"priya"},{id:3,name:"rahul"}
    ])
  return (
    <div>
        <h2>our employees</h2>
        {employee.map(empl)}
      
    </div>
  )
}

export default Two
