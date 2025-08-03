import React, { useContext } from 'react'
import { data1, data2 } from '../src/App'

const ChildC = () => {

  const FirstName = useContext(data1);
  const gender = useContext(data2);

  return (
    <div>
      <h1>Hi my name is {FirstName} and my gender is {gender}</h1>
    </div>
  )
}

export default ChildC