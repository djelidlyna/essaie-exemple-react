import React,{useContext} from 'react'
import { context } from './Home'


function Hookschild() {
    const contexe= useContext(context)
       console.log(contexe)
  return (
    <div>
     
        <h1>Hooks child</h1>
        <p>Data: {JSON.stringify(contexe.data)}</p>
        <p>X: {contexe.x}</p>
    
    </div>
  )
}

export default Hookschild