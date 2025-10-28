import React, { useState } from 'react';
import { v4 as uuid } from 'uuid';

const Form = ({ todos, setTodos }) => {
  const [input, setInput] = useState('');

  const onChange = (e) => {
    setInput(e.target.value);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setTodos([
      ...todos,
      { name: input, completed: false, id: uuid() }
    ]);
    setInput(''); 
  };

  return (
    <form onSubmit={onSubmit}>
      <input
        className='form-input'
        type='text'
        placeholder='Enter a todo'
        autoComplete='off'
        value={input}
        onChange={onChange}
      />
      <button className='form-btn' type='submit'>Add</button>
    </form>
  );
};

export default Form;
