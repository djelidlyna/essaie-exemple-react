import React,{useEffect,useState} from 'react'
import axios from 'axios';


function Useeffecthook() {


  const [count,setCount]=useState(0);
const [users,setUsers]=useState([]);
const  [username,setUsername]=useState('');
useEffect(() => {



  // Code à exécuter lors du rerender du composant (sans arguments)
  console.log('Composant rerendered');

  // Code à exécuter lors du changement de la valeur de count
  console.log(`Valeur de count : ${count}`);
   // Le tableau vide signifie que l'effet ne s'exécute qu'au montage et au démontage

 },[count] );


// fonction pour avoir les utilisateur d'une api
const getUsers = ()=>{
  axios.get('https://jsonplaceholder.typicode.com/users')
 .then(function(response) {
 console.log(response.data);
 //  ca rerourne une promise
//  hadi madjayach on prefere utiliser les useeffect
//  setUsers(response.data);
})
.catch((error) => {
 console.error(error);
});
}


// lappler 1 seule fois pour eviter la loop infinie pcq lokan khkinaha hkdak a chaque fois ydji yexecuti y"wd yrerender et on avont
useEffect(() => {
  getUsers();
}, []);


useEffect(() => {
  if (username.length > 10) {
    alert(`Username passed 10 char`);
    // a chaque fois il tchek le username
  }
}, [username]);



// unmounting
useEffect(() => {

  // ki ykon kayen des fo,ction "ndhom clear dyalhom nutilisiwhom f useeffect"
  const intervale=setInterval(() => {
    console.log('Interval running');
  }, 1000);
  return () => {
    // Cleanup code here pour la performance
    clearInterval(intervale);
  };
}, []);

  return (
    <div>
<h1>{count}</h1>
<button onClick={() => setCount(count + 1)}>Increment</button>
<input type="text" />

    </div>
  )
}

export default Useeffecthook