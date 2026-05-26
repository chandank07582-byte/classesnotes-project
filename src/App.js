
import './App.css';
import NavBar from './component/NavBar';
import TextForm from './component/TextForm';
import { useState } from 'react';
function App() {
  const[entext,setentext] = useState("")
  const[mode,setmode]=useState("")
  const navcolor= () => {
    if(mode == "dark"){
      setmode("light")
        document.body.style.backgroundColor ="#0000"
        setentext("Enable Dark mode")
    }
   else {
      setmode("dark")
         document.body.style.backgroundColor ="#1B3842"
      setentext("Enable Light Mode")
    }
  }
  
  return (
    
<>
<NavBar title="ClassNotes" Mode={mode} home="Home" ENtext={entext} navcolor ={navcolor} />
<TextForm  navcolor={navcolor}/>

</>

  );
}

export default App;