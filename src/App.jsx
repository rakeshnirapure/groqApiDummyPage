import React,{useState} from 'react'
import './App.css';
import askAi from "./askAi"
export default function App() {
  const[output,setOutput]=useState("");
  async function handleAi(e){
    e.preventDefault()
    let question =e.target[0].value
    let answer = await askAi(question)
    setOutput(answer)

  }
  return (
    <div>
      <center>
        <h2 id="heading">The Ai App</h2>
        
        <div id='Form'>
          <form onSubmit={handleAi}>
            <input type="text"  placeholder='Search...'/>
            <button>Ask Ai</button>
          </form>
        </div>

        <div id='outPut'>
         {output}
        </div>
      </center>
    </div>
  )
}
