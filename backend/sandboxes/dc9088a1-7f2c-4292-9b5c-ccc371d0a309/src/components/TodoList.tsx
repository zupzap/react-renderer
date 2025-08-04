import React from 'react';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

interface TodoListProps {
  todos: Todo[];
  toggleComplete: (id: string) => void;
  deleteTodo: (id: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, toggleComplete, deleteTodo }) => {
  return (
    <ul className="mt-4">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700 last:border-b-0"
        >
          <div className="flex items-center">
            <input
              type="checkbox"
              id={`todo-${todo.id}`}
              className="mr-2 h-5 w-5 text-blue-600 rounded focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-offset-gray-800"
              checked={todo.completed}
              onChange={() => toggleComplete(todo.id)}
            />
            <label
              htmlFor={`todo-${todo.id}`}
              className={`text-gray-700 dark:text-gray-300 ${todo.completed ? 'line-through' : ''}`}
            >
              {todo.text}
            </label>
          </div>
          <button
            onClick={() => deleteTodo(todo.id)}
            className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-600 focus:outline-none"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
