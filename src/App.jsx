import { useEffect, useState } from "react";
import Todoinput from "../components/Todoinput";
import Todolist from "../components/Todolist";

function App() {
  const [todos, setTodos] = useState([]);
  const addTodo = (newTodo) => {
    const newTodoList = [...todos, newTodo];
    persistData(newTodoList);
    setTodos(newTodoList);
  };

  const [todoVal, setTodoVal] = useState("");

  function persistData(newList) {
    localStorage.setItem("todos", JSON.stringify({ todos: newList }));
  }

  function handleDelete(index) {
    const newTodoList = todos.filter((todo, todoIndex) => {
      return todoIndex !== index;
    });
    persistData(newTodoList);
    setTodos(newTodoList);
  }

  function handleEdit(index) {
    const valToBeEdited = todos[index];
    setTodoVal(valToBeEdited);
    handleDelete(index);
  }

  useEffect(() => {
    if (!localStorage) {
      return;
    }

    let localTodos = localStorage.getItem("todos");
    if (!localTodos) {
      return;
    }
    localTodos = JSON.parse(localTodos).todos;
    setTodos(localTodos);
  }, []);
  return (
    <>
      <center>
        <h2>ToDo List</h2>
      </center>
      <Todoinput
        addTodo={addTodo}
        todoVal={todoVal}
        setTodoVal={setTodoVal}
      ></Todoinput>
      <Todolist
        todos={todos}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
      ></Todolist>
    </>
  );
}

export default App;
