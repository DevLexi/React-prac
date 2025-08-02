import React from 'react'
import Fruit from './Fruit.jsx';

function Fruits() {
    const fruits = [{name: 'Apple', price: '20', color: 'red'}, {name: 'Banana', price: '10', color: 'yellow'}, {name: 'Grapes', price: '15', color: 'purple'}];
  return (
    <ul>
       {fruits.map(fruit => 
        <li><Fruit name={fruit.name} price={fruit.price} color={fruit.color} /></li>
       )}
    </ul>
  )
}

export default Fruits