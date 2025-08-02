import React from 'react'

function Animals() {
    let animals = ['DOGS', 'CATS', 'SNAKES']
  return (
    <ul>
      {animals.map(animal => 
        <li key={animal}> {animal} </li>
      )}
    </ul>
  )
}

export default Animals