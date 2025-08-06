import React, { useState, useEffect, useMemo, FormEvent, FC } from 'react';

// Type Definitions for our Todo app
type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

type Filter = 'all' | 'active' | 'completed';

// Helper Icon Components (self-contained SVGs for simplicity)
const SunIcon: FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M12 12a5 5 0 100-10 5 5 0 000 10z" />
  </svg>
);

const MoonIcon: FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

const TrashIcon: FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const App: FC = () => {
    // State for dark mode, reads from localStorage or system preference
    const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
        if (typeof window !== 'undefined') {
            const savedTheme = window.localStorage.getItem('theme');
            if (savedTheme === 'dark') return true;
            if (savedTheme === 'light') return false;
            return window.matchMedia('(prefers-color-scheme: dark)').matches;
        }
        return false;
    });

    // State for todos, loading from localStorage
    const [todos, setTodos] = useState<Todo[]>(() => {
        if (typeof window !== 'undefined') {
            const savedTodos = window.localStorage.getItem('todos');
            return savedTodos ? JSON.parse(savedTodos) : [];
        }
        return [];
    });

    const [newTodoText, setNewTodoText] = useState<string>('');
    const [filter, setFilter] = useState<Filter>('all');

    // Effect for applying dark mode and saving preference
    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
            window.localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            window.localStorage.setItem('theme', 'light');
        }
    }, [isDarkMode]);

    // Effect for saving todos to localStorage
    useEffect(() => {
        window.localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);
    
    const activeTodoCount = useMemo(() => todos.filter(todo => !todo.completed).length, [todos]);

    const filteredTodos = useMemo(() => {
        switch (filter) {
            case 'active':
                return todos.filter(todo => !todo.completed);
            case 'completed':
                return todos.filter(todo => todo.completed);
            case 'all':
            default:
                return todos;
        }
    }, [todos, filter]);

    const handleAddTodo = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const text = newTodoText.trim();
        if (text) {
            setTodos(prev => [...prev, { id: Date.now().toString(), text, completed: false }]);
            setNewTodoText('');
        }
    };

    const handleToggleTodo = (id: string) => {
        setTodos(prev => prev.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const handleDeleteTodo = (id: string) => {
        setTodos(prev => prev.filter(todo => todo.id !== id));
    };

    const handleClearCompleted = () => {
        setTodos(prev => prev.filter(todo => !todo.completed));
    };

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-slate-900 text-gray-800 dark:text-gray-200 font-sans transition-colors duration-500">
            <div className="absolute top-0 left-0 w-full h-[300px] bg-cover bg-center transition-all duration-500" style={{backgroundImage: isDarkMode ? "url('https://images.unsplash.com/photo-1532372576244-7865e2a4a7a4?q=80&w=2694&auto=format&fit=crop')" : "url('https://images.unsplash.com/photo-1506304536166-7de1b9370012?q=80&w=2574&auto=format&fit=crop')"}}>
                 <div className="absolute inset-0 bg-black/30"></div>
            </div>
            
            <main className="relative max-w-xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 pb-24">
                <header className="flex justify-between items-center mb-8">
                    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-widest text-white uppercase">Todo</h1>
                    <button onClick={() => setIsDarkMode(prev => !prev)} className="p-2 rounded-full text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 transition-transform transform hover:scale-110">
                        {isDarkMode ? <SunIcon className="w-7 h-7" /> : <MoonIcon className="w-7 h-7" />}
                    </button>
                </header>

                <form onSubmit={handleAddTodo} className="mb-6">
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 border-2 border-gray-300 dark:border-gray-600 rounded-full"></span>
                        <input
                            type="text"
                            value={newTodoText}
                            onChange={(e) => setNewTodoText(e.target.value)}
                            placeholder="Create a new todo..."
                            className="w-full pl-14 pr-4 py-4 rounded-md bg-white dark:bg-slate-800 text-gray-800 dark:text-gray-200 shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all duration-300"
                        />
                    </div>
                </form>

                <div className="bg-white dark:bg-slate-800 rounded-md shadow-lg overflow-hidden">
                    {filteredTodos.length > 0 ? (
                        <ul>
                            {filteredTodos.map((todo, index) => (
                                <li key={todo.id} className={`flex items-center justify-between p-4 border-b border-gray-200 dark:border-slate-700 group ${index === 0 ? 'border-t-0' : ''}`}>
                                    <div className="flex items-center flex-grow min-w-0">
                                        <button 
                                            onClick={() => handleToggleTodo(todo.id)} 
                                            className={`flex-shrink-0 relative w-6 h-6 border-2 rounded-full cursor-pointer transition-all duration-300 ${todo.completed ? 'border-blue-500 bg-gradient-to-br from-blue-400 to-purple-500' : 'border-gray-300 dark:border-gray-600 hover:border-blue-500'}`}
                                            aria-label={todo.completed ? 'Mark as not completed' : 'Mark as completed'}
                                        >
                                            {todo.completed && (
                                                <svg className="w-4 h-4 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                </svg>
                                            )}
                                        </button>
                                        <span className={`ml-4 text-lg break-words transition-colors duration-300 ${todo.completed ? 'line-through text-gray-400 dark:text-gray-500' : 'text-gray-700 dark:text-gray-300'}`}>
                                            {todo.text}
                                        </span>
                                    </div>
                                    <button onClick={() => handleDeleteTodo(todo.id)} aria-label={`Delete todo: ${todo.text}`} className="ml-4 flex-shrink-0 text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <TrashIcon className="w-6 h-6" />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="p-8 text-center text-gray-500">Your todo list is gloriously empty!</p>
                    )}

                    <div className="flex justify-between items-center p-4 text-sm text-gray-500 dark:text-gray-400">
                        <span>{activeTodoCount} items left</span>
                        <div className="hidden sm:flex items-center space-x-4 font-bold">
                            {(['all', 'active', 'completed'] as Filter[]).map(f => (
                                <button
                                    key={f}
                                    onClick={() => setFilter(f)}
                                    className={`capitalize hover:text-blue-500 dark:hover:text-blue-400 transition-colors duration-300 ${filter === f ? 'text-blue-500 dark:text-blue-400' : ''}`}
                                >
                                    {f}
                                </button>
                            ))}
                        </div>
                        <button onClick={handleClearCompleted} className="hover:text-gray-800 dark:hover:text-gray-200 transition-colors duration-300">
                            Clear Completed
                        </button>
                    </div>
                </div>
                
                <div className="sm:hidden mt-6 bg-white dark:bg-slate-800 rounded-md shadow-lg p-4 flex justify-center items-center space-x-6 font-bold text-gray-500 dark:text-gray-400">
                     {(['all', 'active', 'completed'] as Filter[]).map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`capitalize hover:text-blue-500 dark:hover:text-blue-400 transition-colors duration-300 ${filter === f ? 'text-blue-500 dark:text-blue-400' : ''}`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
                
                <footer className="text-center mt-12 text-gray-500 dark:text-gray-400 text-sm">
                    <p>Crafted with React, TypeScript, and Tailwind CSS.</p>
                </footer>
            </main>
        </div>
    );
};

export default App;
