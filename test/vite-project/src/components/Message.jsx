import React from 'react'

function Message() {
    function sayHello() {
        console.log('Hello from Message component');
    }
  return (
    <button onClick={sayHello}>Click me to say Hello</button>
  )
}

export default Message