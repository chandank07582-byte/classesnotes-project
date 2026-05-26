import React, {useState} from 'react'
export default function TextForm(props) {
    const [text,setText] = useState("");
    const [textcolor,settextcolor] = useState("")
   const  chcrl = () =>{
         if(textcolor.color == "red"){
             settextcolor({color : "blue"})
         }
         else{
            settextcolor({
               color : "red"
            })
         }
        }
    
  
     const handlertoupcase =() => {
        console.log(text);
        let conv = text.toUpperCase();
        setText(conv);
      
     }

     const handlertolwcase =() => {
        console.log(text);
        let conv = text.toLowerCase();
        setText(conv);
     } 
     const handlerchange =(store) =>{
        setText(store.target.value);
     }
     const handlertoclear = () => {
        setText("");
     }
     const handlertocopy =() => {
        navigator.clipboard.writeText(text);
     }
    const [colores,setcolor] = useState({
     background : "red"
})
const [btntext,setbtntext] =useState("Change Color")
     const chcol = ( ) => {
   if(colores.background == "red") {
      setcolor({background: "blue",
         color: "white"
         
      }) 
      setbtntext("Change to Red") 

   } 
   else {
      setcolor({
         background:"red",
         color: "black"
      
      })
      setbtntext("Change to Blue")
   
      
   }
    }
   
  return (

    <div className='container'style={colores}>
  <div className="mb-3">
 <h1  style={{color: props.Mode === 'light'?'white':'#F5F4F1'}}>Convert Text Format</h1>
  <textarea className="form-control" id="MyBox" rows="9" value={text} onChange={handlerchange}
   style={{background: props.Mode === 'light'?'white':'#AEB2BC'}}></textarea>
</div>
    <button type="button" className="btn btn-primary mx-3" onClick={handlertoupcase} >Convert To UpperCase</button>
    <button type="button" className="btn btn-info mx-3" onClick={handlertolwcase}>Convert To Lowecase</button>
    <button type="button" className="btn btn-danger mx-3" onClick={handlertoclear}>Clear</button>
    <button type="button" className="btn btn-success mx-3" onClick={handlertocopy}>copy</button>
    <button type="button" className="btn btn-warning mx-3" onClick={chcol} style={{background:props.Mode === 'red'?'blue':'white'}}>{btntext}</button >
    <button type="button" className="btn btn-secondary mx-3" onClick={chcrl}>change text color</button>
    <tool/>
    <p> the length of word {text.split(" ").length}  The Length of character {text.length}</p>
  <p>Time to take read complete word {0.08*text.split(" ").length}</p>
  
  
    <h3>Preview</h3>          
    <p>{text}</p>
    </div>
  )} 
