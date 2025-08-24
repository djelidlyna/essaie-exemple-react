import React,{useState} from 'react'
import './Model.css'


function Model2() {
  let [show, setShow] = useState(false)
  return (
    <div className="model2">
      <h1>Model2</h1>
      <button onClick={() => setShow(!show)}>Show/Hide</button>
      {show && <p>This is the content of Model2</p>}
    </div>
  )
}

export default Model2