import React from 'react';

function Inputbutt({ onClick, isEditing }) {
  return (
    <button className='inputbut' onClick={onClick}>
      {isEditing ? 'Update' : 'Add'}
    </button>
  );
}

export default Inputbutt;
