import React from 'react';
import logo from './logo.svg';
import './App.css';
import data from "./folderData"
import CustomFolder from './CustomFolder';



function App() {
 
  return (
    <div>
  <div>
  {data?.map((val:any) => (
    <CustomFolder data={val} />
  ))}
</div>
   
   
    </div>
  );
}

export default App;
