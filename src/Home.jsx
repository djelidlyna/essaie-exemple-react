import React ,{useState,createContext
}from 'react'
import Counter from './componenet/Counter'
import Model from './componenet/Model'
import Model2 from './componenet/Model2'
import Product from './componenet/Product'
import Hooks from './Hooks'
import Todos from './componenet/todolist/todos'
import { Link,Route,Router } from 'react-router-dom'
import Useeffecthook from './Useeffecthook'

 export const context=createContext();
function Home() {
  // les donnes que g 
  const data=[{id:1,name:"product1"},{id:2,name:"product2"}]
   const x='10'
   const [username, setUsername] = useState('');

  return (
    <div> welcome Home
        <Counter></Counter>
      <Model></Model>
      <Model2></Model2>
        <Link to="/product" className="products-title"> Listes des produits</Link>



    
     
      <Todos></Todos>
      {/* partager la data que g sur tout les composants que g */}
<context.Provider value={{ data, x ,setUsername}}>
      <Hooks></Hooks>
    </context.Provider>


    <Useeffecthook></Useeffecthook>
    </div>
  )
}

export default Home