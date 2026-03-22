import { useState , useEffect } from "react"

function FirstCase() {
  const[num , setNum]  = useState(3);
  useEffect(() => {
    console.log("Simple UseEffect Hook");
  })
  console.log("First Case ")
  return (
    <div>
     
     <h3>Increase the count of number {num}</h3>
     <button onClick={() => {
      setNum(num + 1);
     }}> increase count</button>
    </div>
  )
}

export default FirstCase