import React, { useRef } from 'react'
import Hookschild from './Hookschild'

function Hooks() {


    // useref exemple
    // acceder a une reference
      const inputRef = useRef(null);

   const handleChangeBackground = () => {

    // inputRef.current!.style.backgroundColor = "lightblue";
  
};

// malgre le componenet rerender mais je ne pere pas mes data
const count2=useRef(0);



console.log(count2.current);

  return (
    <div>

      <Hookschild ></Hookschild>


{/* useref exemple */}
     <input type="text" placeholder="Entrez un texte" ref={inputRef} />
     <button  onClick={handleChangeBackground}  >Change background</button>


{/*  */}
<h1>{count2.current}</h1>
<button onClick={() => count2.current + 1}>Increment</button>

    </div>
  )
}

export default Hooks
