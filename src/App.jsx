import React, { createContext, useContext } from 'react'
import ChildA from '../Component/ChildA'



const data1 = createContext();
const data2 = createContext();

// Local App component
const App = () => {

  const FirstName = "Samrin"
  const gender = "female"

  return (
    <div>

      <data1.Provider value={FirstName}>
        <data2.Provider value={gender}>
          <ChildA />
        </data2.Provider>
      </data1.Provider>

      {/* <ParentComponent /> */}

    </div>
  )
}

export default App
export { data1, data2 }
