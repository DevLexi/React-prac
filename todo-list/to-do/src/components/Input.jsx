import React from 'react'

function Input({input, setInput}) {
  return (
    <input type="text" className='inputText' placeholder='Enter a Task:' value={input} 
    onChange={(e) => setInput(e.target.value)} />
    
  )
}

export default Input