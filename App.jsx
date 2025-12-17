import Navbar from "./components/Navbar";
import { useEffect, useState } from "react";
import "./app.css";
import { v4 as uuidv4 } from "uuid";

function App() {


  

  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setshowFinished] = useState(true);

  useEffect(() => {
    const todoString = localStorage.getItem("todos");
    if (todoString) {
      setTodos(JSON.parse(todoString));
    }
  }, []);

  const saveToLS = (newTodos) => {
    localStorage.setItem("todos", JSON.stringify(newTodos));
  };

  const handleEdit = (e, id) => {
    const t = todos.find((i) => i.id === id);
    setTodo(t.todo);
    const newTodos = todos.filter((item) => item.id !== id);
    setTodos(newTodos);
    saveToLS(newTodos);
  };

  const handleDelete = (e, id) => {
    const newTodos = todos.filter((item) => item.id !== id);
    setTodos(newTodos);
    saveToLS(newTodos);
  };

  const handleAdd = () => {
    if (todo.length > 3) {
      const newTodos = [...todos, { id: uuidv4(), todo, isCompleted: false }];
      setTodos(newTodos);
      setTodo("");
      saveToLS(newTodos);
    }
  };

  const handleChange = (e) => setTodo(e.target.value);

  const handleCheckbox = (e) => {
    const id = e.target.name;
    const newTodos = todos.map((item) =>
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    );
    setTodos(newTodos);
    saveToLS(newTodos);
  };

  const visibleTodos = showFinished
    ? todos
    : todos.filter((item) => !item.isCompleted);

  return (
    <>
    
      <Navbar />
      <div className="mainbg">
        <div className="container mx-auto my-5 rounded-xl p-5 bg-purple-300 min-h-[80vh]">
          <div className="addTodo my-5">
            <h2 className="text-lg font-bold">Add new task</h2>
            <div className="flex flex-col sm:flex-row items-start sm:items-center">
              <input
                onChange={handleChange}
                value={todo}
                type="text"
                className="w-full sm:w-1/2 border border-gray-400 rounded-md p-2 my-2 sm:my-0"
                placeholder="Enter Task"
              />
              <button
                onClick={handleAdd}
                disabled={todo.length <= 3}
                className="bg-purple-500 hover:bg-purple-800 p-2 py-2 text-sm font-bold text-white rounded-md sm:mx-6 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
              >
                Save
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={showFinished}
              onChange={() => setshowFinished(!showFinished)}
            />
            <span>Show Finished</span>
          </div>

          <h2 className="text-xl font-bold mt-3">Your Tasks</h2>
          <div className="todos">
            {visibleTodos.length === 0 && (
              <div className="m-5">No Task to display</div>
            )}

            <div className="flex flex-col sm:flex-wrap sm:flex-row gap-3">
              {visibleTodos.map((item) => (
                <div
                  key={item.id}
                  className="todo flex flex-col sm:flex-row sm:items-center justify-between bg-white rounded-lg p-3 w-full sm:w-1/3 shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <input
                      name={item.id}
                      onChange={handleCheckbox}
                      type="checkbox"
                      checked={item.isCompleted}
                    />
                    <div className={item.isCompleted ? "line-through" : ""}>
                      {item.todo}
                    </div>
                  </div>
                  <div className="buttons flex gap-2 mt-2 sm:mt-0">
                    <button
                      onClick={(e) => handleEdit(e, item.id)}
                      className="bg-purple-500 hover:bg-purple-800 px-3 py-1 text-sm font-bold text-white rounded-md cursor-pointer flex items-center gap-1"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={(e) => handleDelete(e, item.id)}
                      className="bg-purple-500 hover:bg-purple-800 px-3 py-1 text-sm font-bold text-white rounded-md cursor-pointer flex items-center gap-1"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

     
    </>
  );
}

export default App;
