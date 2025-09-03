import React from "react";
import { useState } from "react";

function App() {

  const [inputValue, setInputValue] = useState('7mincode');

  const handleInputChange = (event) => {
          //even.target.value in input 
          setInputValue(event.target.value);
  } 
        
  return(
    <div>
      <h1>Real Time Typings</h1>
      <input type="text" 
      placeholder="Type something..."
      value={inputValue}
      onChange={handleInputChange}/>
      <p>You are Typing : <strong>{inputValue}</strong></p>
    </div>
  )

}

export default App















// // 1 state Varible (state)
// // 2 Setter Function (update function)
// // 3 initial Value (Value)
// const [count, setCount] = useState(0)

// const increaseCount = () => {
//     setCount(count + 1)
// }
// const descraseCount=()=>{
//   setCount(count - 1)
// }
// return(
//   <div className="app">
//     <h1>Simple Counter</h1>
//     <div className="counter-box">
//       <button onClick={descraseCount}>-</button>
//       <span>{count}</span>
//       <button onClick={increaseCount}>+</button>
//     </div>

//   </div>
// )



