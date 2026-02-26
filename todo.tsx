import React, { useState } from 'react'
interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}   

export const Todo = () => {

  const [todos, setTodos] = useState([]);
  const[input, setInput] = useState('');
  const [filter,setFilter] = useState<'all'|'completed'|'pending'>('all');

const handleAddTodo = () => {
if(input.trim() === '') return;
const newTodo: TodoItem = {
  id: Date.now().toString(),
  text: input,
  completed: false
};
setTodos(prev => [...prev, newTodo]);
setInput('');   
}
 const handletoggleTodo = (id: string) => {
setTodos(prev => prev.map(todo => {
  if(todo.id === id) {
    return {...todo, completed: !todo.completed}
  }
  return todo;
}))             
 }
 const handleDeleteTodo = (id: string) => {
if(todos.length === 0) return;
setTodos(prev => prev.filter(todo => todo.id !== id));      
 }
 const filteredTodos = todos.filter(todo => {
   if(filter === 'completed') return todo.completed;
   if(filter === 'pending') return !todo.completed;
   return true;
 });
 
    return (
    <div>Todo</div>

    <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a new todo" /><button onClick={handleAddTodo}>Add</button></>

      <div>
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('completed')}>Completed</button>
        <button onClick={() => setFilter('pending')}>Pending</button>
      </div>
    
        {filteredTodos.length === 0 ? (
        <p>No todos available</p>
      ) : (
        <>
         <div className="todo-grid">
          {filteredTodos.map(todo => (
            <div key={todo.id} className="todo-item">
              <span className={todo.completed ? "completed" : ""}>{todo.text}</span>
              <button onClick={() => handletoggleTodo(todo.id)}>Toggle</button>
              <button onClick={() => handleDeleteTodo(todo.id)}>Delete</button>
            </div>
          ))}
        </div>
        </>  
      )}
    </>
  )
}
