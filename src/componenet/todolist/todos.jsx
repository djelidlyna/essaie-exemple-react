import React, { useState } from "react";
import './todolist.css';

function Todos() {
  const [todos, setTodos] = useState([{ text: "", completed: false }]);
  const [newTodo, setNewTodo] = useState("");

  function handleInputChange(event) {
    setNewTodo(event.target.value);
  }

  function addTodo() {
    if (newTodo.trim() !== "") {
      setTodos(t => [...t, { text: newTodo, completed: false }]);
      setNewTodo("");
    }
  }

  function removeTodo(index) {
    const updatedTodos = todos.filter((_, i) => i !== index );
    setTodos(updatedTodos);
  }
  function clearall(){
    setTodos([]);
  }

  function checkTodo(index) {
    const updatedTodos = todos.map((todo, i) => 
      i === index ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
  }

  const nonEmptyTodos = todos.filter(todo => todo.text.trim() !== "");





  function updateTodo(index) {
    const updatedText = prompt("Modifier la tâche :", todos[index].text);
    if (updatedText !== null && updatedText.trim() !== "") {
      const updatedTodos = todos.map((todo, i) => i === index ? { ...todo, text: updatedText } : todo);
      setTodos(updatedTodos);
    }
  }

  return (
    <div className="todo-container">
      <h2 className="todo-title">Liste des tâches</h2>
      <ul className="todo-list">
        {nonEmptyTodos.map((todo, index) => (
          <li 
            key={index}
            className={`todo-item ${todo.completed ? 'completed' : ''}`}
          >
            <span>{todo.text}</span>
            <div>
              <button 
                onClick={() => checkTodo(index)}
                className="todo-check-btn"  >
                {todo.completed ? 'Décocher' : 'Cocher'}
              </button>

              <button  onClick={() => removeTodo(index)} className="todo-delete-btn" >
                Supprimer
              </button>
              <button onClick={() => updateTodo(index)}  className="todo-update-btn">Update</button>

            </div>

          </li>
        ))}
      </ul>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          addTodo();
        }}
        className="todo-form"
      >
        <input
          type="text"
          name="todo"
          placeholder="Nouvelle tâche"
          required
          value={newTodo}
          onChange={handleInputChange}
          className="todo-input"
        />
        <button 
          type="submit"
          className="todo-add-btn"
        >
          Ajouter
        </button>
        <button onClick={clearall}>
          tout supprimer
        </button>
      </form>
    </div>
  );
}

export default Todos;