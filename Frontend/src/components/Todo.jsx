
import React, { useEffect, useState } from "react";

const API_URL = "https://todo-1-7r84.onrender.com/api/v1/todo";";

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Get All Todos
  const getAllTodos = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/get-all-todos`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setTodos(result.data || []);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Add Todo
  const addTodo = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/add-todo`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setMessage(result.message);
      setTitle("");
      setContent("");

      getAllTodos();
    } catch (error) {
      setMessage(error.message);
    }
  };

  // Delete Todo
  const deleteTodo = async (todoId) => {
    try {
      const response = await fetch(
        `${API_URL}/delete-todo/${todoId}`,
        {
          method: "DELETE",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setMessage(result.message);
      getAllTodos();
    } catch (error) {
      setMessage(error.message);
    }
  };

  // Edit Todo
  const editTodo = (todo) => {
    setEditingId(todo._id);
    setTitle(todo.title);
    setContent(todo.content);
  };

  // Update Todo
  const updateTodo = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `${API_URL}/update-todo/${editingId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title,
            content,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setMessage(result.message);
      setTitle("");
      setContent("");
      setEditingId(null);

      getAllTodos();
    } catch (error) {
      setMessage(error.message);
    }
  };

  // Fetch Todos when component loads
  useEffect(() => {
    getAllTodos();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          My Todo App
        </h1>

        {/* Message */}
        {message && (
          <div className="bg-blue-100 text-blue-700 p-3 rounded-lg mb-5">
            {message}
            <button
              onClick={() => setMessage("")}
              className="float-right font-bold"
            >
              X
            </button>
          </div>
        )}

        {/* Todo Form */}
        <form
          onSubmit={editingId ? updateTodo : addTodo}
          className="bg-white p-6 rounded-xl shadow-md mb-8"
        >
          <h2 className="text-2xl font-semibold mb-5 text-gray-800">
            {editingId ? "Update Todo" : "Create New Todo"}
          </h2>

          <input
            type="text"
            placeholder="Enter todo title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 mb-4 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <textarea
            placeholder="Enter todo content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="4"
            className="w-full border border-gray-300 rounded-lg p-3 mb-4 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div className="flex gap-3">

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              {editingId ? "Update Todo" : "Add Todo"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setTitle("");
                  setContent("");
                }}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg"
              >
                Cancel
              </button>
            )}

          </div>
        </form>

        {/* Todo List */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-5">
            All Todos ({todos.length})
          </h2>

          {loading ? (
            <p className="text-center text-gray-500">
              Loading todos...
            </p>
          ) : todos.length === 0 ? (
            <p className="text-center bg-white p-6 rounded-lg text-gray-500">
              No todos found. Create your first todo!
            </p>
          ) : (
            <div className="space-y-4">

              {todos.map((todo) => (
                <div
                  key={todo._id}
                  className="bg-white p-5 rounded-xl shadow-md"
                >
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {todo.title}
                  </h3>

                  <p className="text-gray-600 mb-4">
                    {todo.content}
                  </p>

                  <div className="flex gap-3">

                    <button
                      onClick={() => editTodo(todo)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteTodo(todo._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
                    >
                      Delete
                    </button>

                  </div>
                </div>
              ))}

            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Todo;
