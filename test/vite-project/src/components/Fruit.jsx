import React from 'react'

function Fruit({name, price, color}) {
  return (
    <div>The price of the {name} is {price} and it's color is {color}.</div>
  )
}

export default Fruit
