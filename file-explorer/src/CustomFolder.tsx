import React from 'react'
import data from "./folderData"

function CustomFolder(props:any) {
    const data = props.data;

console.log(data,"=====456======")


  return (
  
    <div style={{ paddingLeft: "20px" }}>
    {data?.type === "folder" ? (
        <>
      <p>📁 {data.name}</p>
   
     {data?.children?.map((child: any) => (
        <CustomFolder key={child.id} data={child} />
      ))}
      </>
    ) : (
      <p>📄 {data.name}</p>
     
    )}
  </div>


)
}

export default CustomFolder