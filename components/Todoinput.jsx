import React, { useState } from "react";

export default function Todoinput(props) {
  const { addTodo, todoVal, setTodoVal } = props;
  return (
    <header>
      <input
        type="text"
        placeholder="Enter todo..."
        value={todoVal}
        onChange={(e) => setTodoVal(e.target.value)}
      />
      <button
        onClick={() => {
          addTodo(todoVal);
          setTodoVal("");
        }}
      >
        Add
      </button>
    </header>
  );
}
