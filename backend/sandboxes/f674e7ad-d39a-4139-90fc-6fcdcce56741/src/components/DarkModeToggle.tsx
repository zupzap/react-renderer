import React from 'react';

interface DarkModeToggleProps {
  darkMode: boolean;
  setDarkMode: (darkMode: boolean) => void;
}

const DarkModeToggle: React.FC<DarkModeToggleProps> = ({ darkMode, setDarkMode }) => {
  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="focus:outline-none"
      aria-label="Toggle Dark Mode"
    >
      {darkMode ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-6 h-6 text-yellow-400"
        >
          <path
            fillRule="evenodd"
            d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V6.75a.75.75 0 01.75-.75zM6 12a.75.75 0 01.75-.75h2.25a.75.75 0 010 1.5H6.75a.75.75 0 01-.75-.75zM18 12a.75.75 0 01.75-.75h2.25a.75.75 0 010 1.5H18.75a.75.75 0 01-.75-.75zM12 18a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V18.75a.75.75 0 01.75-.75zM12.75 15a.75.75 0 00-.75.75v2.25a.75.75 0 001.5 0V15.75a.75.75 0 00-.75-.75zM6 6a.75.75 0 01.75-.75h2.25a.75.75 0 01.53.22l1.311 1.312a.75.75 0 001.06 1.06l1.312 1.311a.75.75 0 01.22.53v6a.75.75 0 01-.22.53l-1.311 1.312a.75.75 0 00-1.06 1.06l-1.312 1.311a.75.75 0 01-.53.22H6.75a.75.75 0 01-.53-.22l-1.311-1.312a.75.75 0 00-1.06-1.06l-1.312-1.311a.75.75 0 01-.22-.53v-6a.75.75 0 01.22-.53l1.311-1.312a.75.75 0 001.06-1.06l1.312-1.311a.75.75 0 01.53-.22z"
            clipRule="evenodd"
          />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-6 h-6 text-gray-800 dark:text-gray-200"
        >
          <path
            fillRule="evenodd"
            d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6.75a.75.75 0 011.5 0A7.47 7.47 0 0110.528 3.287a.75.75 0 01.819-.162c1.777.693 3.542 1.544 5.13 2.53a.75.75 0 01.018 1.042C15.522 9.037 15.75 10.371 15.75 12a.75.75 0 01-.75.75H5.25a.75.75 0 01-.75-.75c0-1.629.228-2.963.62-4.156a.75.75 0 011.042-.018 8.968 8.968 0 002.53-5.13.75.75 0 01.819-.162zm4.232 1.876a6.029 6.029 0 01-1.743 10.754a.75.75 0 001.174.942 7.529 7.529 0 002.205-13.547.75.75 0 00-.636-.149z"
            clipRule="evenodd"
          />
        </svg>
      )}
    </button>
  );
};

export default DarkModeToggle;
