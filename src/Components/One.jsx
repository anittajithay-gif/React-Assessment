import React from 'react'

function One(props) {
  return (
    <div>
      <h2 >name:{props.name}</h2>
      <h2>department:{props.department}</h2>
      <h2>CGPA:{props.CGPA}</h2>
    </div>
  )
}

export default One
