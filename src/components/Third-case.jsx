import { useState , useEffect } from "react"

function ThirdCase() {
  const[num , setNum]  = useState(3);
  const[newnum , setNewNum] = useState(100)


  useEffect(() => {
    console.log("Simple UseEffect Hook");
  },[num]);



  console.log("Third Case")
  return (
    <div>
     
     <h3>Increase the count of number {num}</h3>
     <button onClick={() => {
      setNum(num + 1);
     }}> increase count</button>


     <button onClick={() => {
        setNewNum(newnum + 100)
     }}>new Number {newnum}</button>
    </div>
  )
}

export default ThirdCase