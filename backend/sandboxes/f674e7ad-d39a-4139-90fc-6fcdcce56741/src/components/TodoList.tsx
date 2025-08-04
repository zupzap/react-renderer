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
    <ul>
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700"
        >
          <div className="flex items-center">
            <input
              type="checkbox"
              id={`todo-${todo.id}`}
              checked={todo.completed}
              onChange={() => toggleComplete(todo.id)}
              className="mr-2 h-4 w-4 text-blue-600 rounded focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800"
            />
            <label
              htmlFor={`todo-${todo.id}`}
              className={`
                  ${todo.completed ? 'line-through text-gray-500 dark:text-gray-400' : ''}
                  text-gray-800 dark:text-gray-200
              `}
            >
              {todo.text}
            </label>
          </div>
          <button
            onClick={() => deleteTodo(todo.id)}
            className="text-red-500 hover:text-red-700 dark:hover:text-red-400 focus:outline-none"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
