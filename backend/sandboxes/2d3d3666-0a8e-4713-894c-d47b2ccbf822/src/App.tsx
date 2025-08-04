import React, { useState, useEffect } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const storedTodos = localStorage.getItem('todos');
      if (storedTodos) {
        setTodos(JSON.parse(storedTodos));
      }
    } catch (err) {
      console.error("Failed to load todos from localStorage", err);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('todos', JSON.stringify(todos));
    } catch (err) {
      console.error("Failed to save todos to localStorage", err);
    }
  }, [todos]);

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (newTodo.trim() === '') {
      setError('A todo description is required.');
      return;
    }
    const newTodoItem = {
      id: Date.now(),
      text: newTodo.trim(),
      completed: false
    };
    setTodos([newTodoItem, ...todos]);
    setNewTodo('');
    setError('');
  };

  const handleToggleComplete = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeTodosCount = todos.filter(todo => !todo.completed).length;

  const FilterButton = ({ filterType, children }) => (
    <button
      onClick={() => setFilter(filterType)}
      className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
        filter === filterType
          ? 'bg-blue-600 text-white shadow'
          : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
      }`}
      aria-pressed={filter === filterType}
    >
      {children}
    </button>
  );

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen font-sans text-gray-800 dark:text-gray-200 flex items-start justify-center p-4 pt-12 md:pt-20">
      <div className="w-full max-w-2xl">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 md:p-8 transform transition-all hover:scale-[1.01]">
          <header className="mb-8">
            <h1 className="text-4xl md:text-5xl font-extrabold text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600">
              Todo App
            </h1>
            <p className="text-center text-gray-500 dark:text-gray-400 mt-2">Manage your tasks with ease and style.</p>
          </header>

          <form onSubmit={handleAddTodo} className="mb-4">
            <label htmlFor="new-todo-input" className="sr-only">
              Add a new todo
            </label>
            <div className="flex items-center gap-3">
              <input
                id="new-todo-input"
                type="text"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                placeholder="What needs to be done?"
                className="flex-grow p-3 bg-gray-50 dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition"
                aria-invalid={!!error}
                aria-describedby="todo-error"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold p-3 rounded-xl transition-colors shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800"
                aria-label="Add new todo"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
            {error && (
              <p id="todo-error" className="text-red-500 text-sm mt-2" aria-live="polite">
                {error}
              </p>
            )}
          </form>

          <div className="flex items-center justify-between bg-gray-100 dark:bg-gray-900/50 p-2 rounded-xl mb-6">
             <span className="text-sm text-gray-600 dark:text-gray-400 px-2">{activeTodosCount} item{activeTodosCount !== 1 && 's'} left</span>
             <div className="flex justify-center gap-2">
                <FilterButton filterType="all">All</FilterButton>
                <FilterButton filterType="active">Active</FilterButton>
                <FilterButton filterType="completed">Completed</FilterButton>
             </div>
          </div>

          <main>
            <ul className="space-y-3">
              {filteredTodos.length > 0 ? (
                filteredTodos.map(todo => (
                  <li
                    key={todo.id}
                    className={`flex items-center p-4 rounded-xl transition-all duration-300 group ${
                      todo.completed
                        ? 'bg-gray-100 dark:bg-gray-800/50'
                        : 'bg-white dark:bg-gray-700/50 shadow-sm hover:shadow-md'
                    }`}
                  >
                    <button
                      onClick={() => handleToggleComplete(todo.id)}
                      className={`w-6 h-6 mr-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                        todo.completed
                          ? 'bg-green-500 border-green-500'
                          : 'border-gray-300 dark:border-gray-500 group-hover:border-blue-500'
                      }`}
                      aria-label={todo.completed ? `Mark ${todo.text} as not complete` : `Mark ${todo.text} as complete`}
                    >
                      {todo.completed && (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                    <span
                      className={`flex-grow text-gray-700 dark:text-gray-200 transition-colors ${
                        todo.completed ? 'line-through text-gray-400 dark:text-gray-500' : ''
                      }`}
                    >
                      {todo.text}
                    </span>
                    <button
                      onClick={() => handleDeleteTodo(todo.id)}
                      className="ml-4 p-1 text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100 focus:outline-none"
                      aria-label={`Delete todo: ${todo.text}`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </li>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                  </svg>
                  <p>You're all caught up!</p>
                  {filter !== 'all' && <p className="text-sm mt-1">Try a different filter to see other tasks.</p>}
                </div>
              )}
            </ul>
          </main>
        </div>
        <footer className="text-center mt-8 text-xs text-gray-400 dark:text-gray-500">
          <p>Add, complete, and delete your tasks.</p>
          <p>Your todos are saved automatically in your browser.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;