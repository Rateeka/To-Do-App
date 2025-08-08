import { useState } from "react";
import { FaPlus, FaTrash, FaEdit } from "react-icons/fa";
import { TiDownload, TiEdit, TiPencil } from "react-icons/ti";

import "./App.css";

function App() {
  const [todos, setTodos] = useState([
    { text: "Learn ReactJS basics", done: true },
    { text: "Practice ReactJS", done: false },
    { text: "Learn Redux", done: false },
    { text: "Code portfolio in React", done: false },
    { text: "Learn React Native", done: false },
  ]);
  const [newTodo, setNewTodo] = useState("");
  const [filter, setFilter] = useState("all");
  const [editIndex, setEditIndex] = useState(null);

  const addTodo = () => {
    if (newTodo.trim()) {
      if (editIndex !== null) {
        const updated = [...todos];
        updated[editIndex].text = newTodo;
        setTodos(updated);
        setEditIndex(null);
      } else {
        setTodos([...todos, { text: newTodo, done: false }]);
      }
      setNewTodo("");
    }
  };

  const toggleDone = (index) => {
    const updatedTodos = todos.map((todo, i) =>
      i === index ? { ...todo, done: !todo.done } : todo
    );
    setTodos(updatedTodos);
  };

  const deleteTodo = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
    if (editIndex === index) {
      setEditIndex(null);
      setNewTodo("");
    }
  };

  const editTodo = (index) => {
    setNewTodo(todos[index].text);
    setEditIndex(index);
  };

  const deleteDoneTasks = () => {
    setTodos(todos.filter((todo) => !todo.done));
    setEditIndex(null);
  };

  const deleteAllTasks = () => {
    setTodos([]);
    setEditIndex(null);
  };

  const filteredTodos =
    filter === "all"
      ? todos
      : filter === "done"
      ? todos.filter((todo) => todo.done)
      : todos.filter((todo) => !todo.done);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-semibold text-center mb-6">TodoInput</h1>
      <div className="bg-white p-4 shadow-md rounded-md mb-6 max-w-7xl mx-auto h-35">
        <div className="flex items-center space-x-2 mb-4">
          <div className="flex items-center border border-gray-300 rounded px-3 py-2 w-full">
            <FaPlus className="text-white  text-3xl mr-2 bg-[#48A6A7] hover:bg-cyan-800 p-1" />
            <input
              type="text"
              placeholder="New Todo"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              className="flex-grow focus:outline-none"
            />
          </div>
        </div>
        <button
          onClick={addTodo}
          className=" bg-[#48A6A7] hover:bg-cyan-800 text-white w-full py-2 rounded h-12"
        >
          {editIndex !== null ? "Update task" : "Add new task"}
        </button>
      </div>

      <h1 className="text-2xl font-semibold text-center mb-4">TodoList</h1>
      <div className="flex justify-center space-x-9 mb-6  ">
        <button
          onClick={() => setFilter("all")}
          className="bg-[#48A6A7] hover:bg-cyan-800 text-white text-xl px-4 py-2 rounded w-100 h-12"
        >
          All
        </button>
        <button
          onClick={() => setFilter("done")}
          className="bg-[#48A6A7] hover:bg-cyan-800 text-white text-xl px-4 py-2 rounded w-100 h-12"
        >
          Done
        </button>
        <button
          onClick={() => setFilter("todo")}
          className="bg-[#48A6A7] hover:bg-cyan-800 text-white text-xl px-4 py-2 rounded w-100 h-12"
        >
          Todo
        </button>
      </div>

      <div className="max-w-7xl mx-auto space-y-4 mt-12">
        {filteredTodos.map((todo, index) => (
          <div
            key={index}
            className="bg-white flex items-center justify-between px-4 py-2 rounded shadow  max-w-7xl mx-auto h-12"
          >
            <span
              className={`flex-grow ${
                todo.done ? "line-through text-red-500 text-xl" : ""
              }`}
            >
              {todo.text}
            </span>
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => toggleDone(index)}
              className="mr-3 text-xl"
            />
            <TiPencil
              className="text-yellow-500 cursor-pointer mr-3 text-xl"
              onClick={() => editTodo(index)}
            />
            <FaTrash
              className="text-red-500 cursor-pointer text-xl"
              onClick={() => deleteTodo(index)}
            />
          </div>
        ))}
      </div>

      <div className="flex justify-center space-x-9 mt-6 max-w-7xl mx-auto ">
        <button
          onClick={deleteDoneTasks}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded w-2xl text-2xl"
        >
          Delete done tasks
        </button>
        <button
          onClick={deleteAllTasks}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded w-2xl text-2xl"
        >
          Delete all tasks
        </button>
      </div>
    </div>
  );
}

export default App;
