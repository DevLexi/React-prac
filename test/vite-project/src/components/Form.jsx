import React,{useState}  from 'react'

function Form() {
    const [name,setName] =  useState({Firstname: " ", Lastname: " "})
    function handleSubmit(e){
         e.preventDefault();
         console.log(name);
    }
  return (
    <div>
      <form ><label >First Name:</label>
        <input onChange={(e) => setName({...name , Firstname:e.target.value})} type="text" value={name.Firstname} />
        <label>Last Name:</label>
        <input onChange={(e) => setName({...name , Lastname:e.target.value})} type="text" value={name.Lastname} />

        <button onClick={(e) =>handleSubmit(e)}>Submit</button>
        </form>
    </div>
  )
}

export default Form