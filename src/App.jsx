import { useState } from 'react'
import './App.css'
import Header from './Task.jsx';
import {Completed} from './Task.jsx';
import {Deleted} from './Task.jsx';


function App() {
  const[showCompleted,setshowCompleted]=useState(false);
  const[showClose,setshowClosed]=useState(false);
  const[showDeleted,setshowDeleted]=useState(false);

  return (
    <>
    <Header 
    onCompleted={() => setshowCompleted(true)} 
    onDeleted={()=>setshowDeleted(true)}
     />
    {showCompleted && (
        <Completed onClose={() => setshowCompleted(false)} />
      )}
      {showDeleted && (
        <Deleted onClose={() => setshowDeleted(false)} />
      )}
    </>
  );
}

export default App
