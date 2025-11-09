import{useState} from "react"
import './App.css'

function Welcome (){
  return (
    <h1>Welcome To My First Component</h1>
  )
}

function App(){
  const[number, setNumber] = useState(10);
  const[interpretation, setInterpretation ] = useState("10 is an even number")

  //Function to update number and interpretation
const updateNumber = (newNumber: number) => {
  setNumber(newNumber)

  // Update  interpretation based on the new number 
  if (newNumber % 2 ===0){
    setInterpretation(` ${newNumber} is Even`)
  } else {
    setInterpretation(` ${newNumber} is Odd`)
  }
  }

  //Event handlers 
  const increment = () => {
    updateNumber(number + 1)
  }

    const decrement = () => {
    updateNumber(number - 1)
  }

  return (
    <div>
      <Welcome />{/* Render the Welcome */}
      <button onClick={increment}>+</button>
      <h5>{number}</h5> {/* Display current number from state */}
      <h2>{interpretation}</h2>
      <button onClick = {decrement}>-</button>
    </div>
  )
}

export default App
