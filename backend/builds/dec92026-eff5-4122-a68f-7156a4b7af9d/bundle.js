/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/react-dom/client.js":
/*!******************************************!*\
  !*** ./node_modules/react-dom/client.js ***!
  \******************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {



var m = __webpack_require__(/*! react-dom */ "react-dom");
if (false) // removed by dead control flow
{} else {
  var i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
  exports.createRoot = function(c, o) {
    i.usingClientEntryPoint = true;
    try {
      return m.createRoot(c, o);
    } finally {
      i.usingClientEntryPoint = false;
    }
  };
  exports.hydrateRoot = function(c, h, o) {
    i.usingClientEntryPoint = true;
    try {
      return m.hydrateRoot(c, h, o);
    } finally {
      i.usingClientEntryPoint = false;
    }
  };
}


/***/ }),

/***/ "./sandboxes/dec92026-eff5-4122-a68f-7156a4b7af9d/src/App.tsx":
/*!********************************************************************!*\
  !*** ./sandboxes/dec92026-eff5-4122-a68f-7156a4b7af9d/src/App.tsx ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);

function App() {
  const [todos, setTodos] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [newTodo, setNewTodo] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [filter, setFilter] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('all');
  const [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    try {
      const storedTodos = localStorage.getItem('todos');
      if (storedTodos) {
        setTodos(JSON.parse(storedTodos));
      }
    } catch (err) {
      console.error("Failed to load todos from localStorage", err);
    }
  }, []);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    try {
      localStorage.setItem('todos', JSON.stringify(todos));
    } catch (err) {
      console.error("Failed to save todos to localStorage", err);
    }
  }, [todos]);
  const handleAddTodo = e => {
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
  const handleToggleComplete = id => {
    setTodos(todos.map(todo => todo.id === id ? {
      ...todo,
      completed: !todo.completed
    } : todo));
  };
  const handleDeleteTodo = id => {
    setTodos(todos.filter(todo => todo.id !== id));
  };
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });
  const activeTodosCount = todos.filter(todo => !todo.completed).length;
  const FilterButton = ({
    filterType,
    children
  }) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    onClick: () => setFilter(filterType),
    className: `px-4 py-2 text-sm font-medium rounded-lg transition-colors ${filter === filterType ? 'bg-blue-600 text-white shadow' : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'}`,
    "aria-pressed": filter === filterType
  }, children);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "bg-gray-100 dark:bg-gray-900 min-h-screen font-sans text-gray-800 dark:text-gray-200 flex items-start justify-center p-4 pt-12 md:pt-20"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "w-full max-w-2xl"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 md:p-8 transform transition-all hover:scale-[1.01]"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("header", {
    className: "mb-8"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h1", {
    className: "text-4xl md:text-5xl font-extrabold text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600"
  }, "Todo App"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    className: "text-center text-gray-500 dark:text-gray-400 mt-2"
  }, "Manage your tasks with ease and style.")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("form", {
    onSubmit: handleAddTodo,
    className: "mb-4"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", {
    htmlFor: "new-todo-input",
    className: "sr-only"
  }, "Add a new todo"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "flex items-center gap-3"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("input", {
    id: "new-todo-input",
    type: "text",
    value: newTodo,
    onChange: e => setNewTodo(e.target.value),
    placeholder: "What needs to be done?",
    className: "flex-grow p-3 bg-gray-50 dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition",
    "aria-invalid": !!error,
    "aria-describedby": "todo-error"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "submit",
    className: "bg-blue-600 hover:bg-blue-700 text-white font-bold p-3 rounded-xl transition-colors shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800",
    "aria-label": "Add new todo"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    className: "h-6 w-6",
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    d: "M12 4v16m8-8H4"
  })))), error && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    id: "todo-error",
    className: "text-red-500 text-sm mt-2",
    "aria-live": "polite"
  }, error)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "flex items-center justify-between bg-gray-100 dark:bg-gray-900/50 p-2 rounded-xl mb-6"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
    className: "text-sm text-gray-600 dark:text-gray-400 px-2"
  }, activeTodosCount, " item", activeTodosCount !== 1 && 's', " left"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "flex justify-center gap-2"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(FilterButton, {
    filterType: "all"
  }, "All"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(FilterButton, {
    filterType: "active"
  }, "Active"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(FilterButton, {
    filterType: "completed"
  }, "Completed"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("main", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("ul", {
    className: "space-y-3"
  }, filteredTodos.length > 0 ? filteredTodos.map(todo => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("li", {
    key: todo.id,
    className: `flex items-center p-4 rounded-xl transition-all duration-300 group ${todo.completed ? 'bg-gray-100 dark:bg-gray-800/50' : 'bg-white dark:bg-gray-700/50 shadow-sm hover:shadow-md'}`
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    onClick: () => handleToggleComplete(todo.id),
    className: `w-6 h-6 mr-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${todo.completed ? 'bg-green-500 border-green-500' : 'border-gray-300 dark:border-gray-500 group-hover:border-blue-500'}`,
    "aria-label": todo.completed ? `Mark ${todo.text} as not complete` : `Mark ${todo.text} as complete`
  }, todo.completed && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    className: "h-4 w-4 text-white",
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 3,
    d: "M5 13l4 4L19 7"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
    className: `flex-grow text-gray-700 dark:text-gray-200 transition-colors ${todo.completed ? 'line-through text-gray-400 dark:text-gray-500' : ''}`
  }, todo.text), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    onClick: () => handleDeleteTodo(todo.id),
    className: "ml-4 p-1 text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100 focus:outline-none",
    "aria-label": `Delete todo: ${todo.text}`
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    className: "h-5 w-5",
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    d: "M6 18L18 6M6 6l12 12"
  }))))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "text-center py-8 text-gray-500 dark:text-gray-400"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    className: "h-12 w-12 mx-auto mb-2 text-gray-400",
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1,
    d: "M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", null, "You're all caught up!"), filter !== 'all' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    className: "text-sm mt-1"
  }, "Try a different filter to see other tasks."))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("footer", {
    className: "text-center mt-8 text-xs text-gray-400 dark:text-gray-500"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", null, "Add, complete, and delete your tasks."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", null, "Your todos are saved automatically in your browser."))));
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (App);

/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "React" ***!
  \************************/
/***/ ((module) => {

module.exports = React;

/***/ }),

/***/ "react-dom":
/*!***************************!*\
  !*** external "ReactDOM" ***!
  \***************************/
/***/ ((module) => {

module.exports = ReactDOM;

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**********************************************************************!*\
  !*** ./sandboxes/dec92026-eff5-4122-a68f-7156a4b7af9d/src/index.tsx ***!
  \**********************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom_client__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom/client */ "./node_modules/react-dom/client.js");
/* harmony import */ var _App__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./App */ "./sandboxes/dec92026-eff5-4122-a68f-7156a4b7af9d/src/App.tsx");
Object(function webpackMissingModule() { var e = new Error("Cannot find module './index.css'"); e.code = 'MODULE_NOT_FOUND'; throw e; }());




const container = document.getElementById('root');
const root = (0,react_dom_client__WEBPACK_IMPORTED_MODULE_1__.createRoot)(container);
root.render(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_App__WEBPACK_IMPORTED_MODULE_2__["default"], null));
})();

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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cmVhY3QtZG9tL2NsaWVudC5qcyIsIndlYnBhY2s6Ly9yZWFjdC1zYW5kYm94LWJhY2tlbmQvLi9zYW5kYm94ZXMvZGVjOTIwMjYtZWZmNS00MTIyLWE2OGYtNzE1NmE0YjdhZjlkL3NyYy9BcHAudHN4Iiwid2VicGFjazovL3JlYWN0LXNhbmRib3gtYmFja2VuZC9leHRlcm5hbCB2YXIgXCJSZWFjdFwiIiwid2VicGFjazovL3JlYWN0LXNhbmRib3gtYmFja2VuZC9leHRlcm5hbCB2YXIgXCJSZWFjdERPTVwiIiwid2VicGFjazovL3JlYWN0LXNhbmRib3gtYmFja2VuZC93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9yZWFjdC1zYW5kYm94LWJhY2tlbmQvd2VicGFjay9ydW50aW1lL2NvbXBhdCBnZXQgZGVmYXVsdCBleHBvcnQiLCJ3ZWJwYWNrOi8vcmVhY3Qtc2FuZGJveC1iYWNrZW5kL3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly9yZWFjdC1zYW5kYm94LWJhY2tlbmQvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9yZWFjdC1zYW5kYm94LWJhY2tlbmQvd2VicGFjay9ydW50aW1lL21ha2UgbmFtZXNwYWNlIG9iamVjdCIsIndlYnBhY2s6Ly9yZWFjdC1zYW5kYm94LWJhY2tlbmQvLi9zYW5kYm94ZXMvZGVjOTIwMjYtZWZmNS00MTIyLWE2OGYtNzE1NmE0YjdhZjlkL3NyYy9pbmRleC50c3giXSwic291cmNlc0NvbnRlbnQiOlsiJ3VzZSBzdHJpY3QnO1xuXG52YXIgbSA9IHJlcXVpcmUoJ3JlYWN0LWRvbScpO1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WID09PSAncHJvZHVjdGlvbicpIHtcbiAgZXhwb3J0cy5jcmVhdGVSb290ID0gbS5jcmVhdGVSb290O1xuICBleHBvcnRzLmh5ZHJhdGVSb290ID0gbS5oeWRyYXRlUm9vdDtcbn0gZWxzZSB7XG4gIHZhciBpID0gbS5fX1NFQ1JFVF9JTlRFUk5BTFNfRE9fTk9UX1VTRV9PUl9ZT1VfV0lMTF9CRV9GSVJFRDtcbiAgZXhwb3J0cy5jcmVhdGVSb290ID0gZnVuY3Rpb24oYywgbykge1xuICAgIGkudXNpbmdDbGllbnRFbnRyeVBvaW50ID0gdHJ1ZTtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIG0uY3JlYXRlUm9vdChjLCBvKTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgaS51c2luZ0NsaWVudEVudHJ5UG9pbnQgPSBmYWxzZTtcbiAgICB9XG4gIH07XG4gIGV4cG9ydHMuaHlkcmF0ZVJvb3QgPSBmdW5jdGlvbihjLCBoLCBvKSB7XG4gICAgaS51c2luZ0NsaWVudEVudHJ5UG9pbnQgPSB0cnVlO1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gbS5oeWRyYXRlUm9vdChjLCBoLCBvKTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgaS51c2luZ0NsaWVudEVudHJ5UG9pbnQgPSBmYWxzZTtcbiAgICB9XG4gIH07XG59XG4iLCJpbXBvcnQgUmVhY3QsIHsgdXNlU3RhdGUsIHVzZUVmZmVjdCB9IGZyb20gJ3JlYWN0JztcblxuZnVuY3Rpb24gQXBwKCkge1xuICBjb25zdCBbdG9kb3MsIHNldFRvZG9zXSA9IHVzZVN0YXRlKFtdKTtcbiAgY29uc3QgW25ld1RvZG8sIHNldE5ld1RvZG9dID0gdXNlU3RhdGUoJycpO1xuICBjb25zdCBbZmlsdGVyLCBzZXRGaWx0ZXJdID0gdXNlU3RhdGUoJ2FsbCcpO1xuICBjb25zdCBbZXJyb3IsIHNldEVycm9yXSA9IHVzZVN0YXRlKCcnKTtcblxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBzdG9yZWRUb2RvcyA9IGxvY2FsU3RvcmFnZS5nZXRJdGVtKCd0b2RvcycpO1xuICAgICAgaWYgKHN0b3JlZFRvZG9zKSB7XG4gICAgICAgIHNldFRvZG9zKEpTT04ucGFyc2Uoc3RvcmVkVG9kb3MpKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoXCJGYWlsZWQgdG8gbG9hZCB0b2RvcyBmcm9tIGxvY2FsU3RvcmFnZVwiLCBlcnIpO1xuICAgIH1cbiAgfSwgW10pO1xuXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKCd0b2RvcycsIEpTT04uc3RyaW5naWZ5KHRvZG9zKSk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBjb25zb2xlLmVycm9yKFwiRmFpbGVkIHRvIHNhdmUgdG9kb3MgdG8gbG9jYWxTdG9yYWdlXCIsIGVycik7XG4gICAgfVxuICB9LCBbdG9kb3NdKTtcblxuICBjb25zdCBoYW5kbGVBZGRUb2RvID0gKGUpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgaWYgKG5ld1RvZG8udHJpbSgpID09PSAnJykge1xuICAgICAgc2V0RXJyb3IoJ0EgdG9kbyBkZXNjcmlwdGlvbiBpcyByZXF1aXJlZC4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgbmV3VG9kb0l0ZW0gPSB7XG4gICAgICBpZDogRGF0ZS5ub3coKSxcbiAgICAgIHRleHQ6IG5ld1RvZG8udHJpbSgpLFxuICAgICAgY29tcGxldGVkOiBmYWxzZVxuICAgIH07XG4gICAgc2V0VG9kb3MoW25ld1RvZG9JdGVtLCAuLi50b2Rvc10pO1xuICAgIHNldE5ld1RvZG8oJycpO1xuICAgIHNldEVycm9yKCcnKTtcbiAgfTtcblxuICBjb25zdCBoYW5kbGVUb2dnbGVDb21wbGV0ZSA9IChpZCkgPT4ge1xuICAgIHNldFRvZG9zKFxuICAgICAgdG9kb3MubWFwKHRvZG8gPT5cbiAgICAgICAgdG9kby5pZCA9PT0gaWQgPyB7IC4uLnRvZG8sIGNvbXBsZXRlZDogIXRvZG8uY29tcGxldGVkIH0gOiB0b2RvXG4gICAgICApXG4gICAgKTtcbiAgfTtcblxuICBjb25zdCBoYW5kbGVEZWxldGVUb2RvID0gKGlkKSA9PiB7XG4gICAgc2V0VG9kb3ModG9kb3MuZmlsdGVyKHRvZG8gPT4gdG9kby5pZCAhPT0gaWQpKTtcbiAgfTtcblxuICBjb25zdCBmaWx0ZXJlZFRvZG9zID0gdG9kb3MuZmlsdGVyKHRvZG8gPT4ge1xuICAgIGlmIChmaWx0ZXIgPT09ICdhY3RpdmUnKSByZXR1cm4gIXRvZG8uY29tcGxldGVkO1xuICAgIGlmIChmaWx0ZXIgPT09ICdjb21wbGV0ZWQnKSByZXR1cm4gdG9kby5jb21wbGV0ZWQ7XG4gICAgcmV0dXJuIHRydWU7XG4gIH0pO1xuXG4gIGNvbnN0IGFjdGl2ZVRvZG9zQ291bnQgPSB0b2Rvcy5maWx0ZXIodG9kbyA9PiAhdG9kby5jb21wbGV0ZWQpLmxlbmd0aDtcblxuICBjb25zdCBGaWx0ZXJCdXR0b24gPSAoeyBmaWx0ZXJUeXBlLCBjaGlsZHJlbiB9KSA9PiAoXG4gICAgPGJ1dHRvblxuICAgICAgb25DbGljaz17KCkgPT4gc2V0RmlsdGVyKGZpbHRlclR5cGUpfVxuICAgICAgY2xhc3NOYW1lPXtgcHgtNCBweS0yIHRleHQtc20gZm9udC1tZWRpdW0gcm91bmRlZC1sZyB0cmFuc2l0aW9uLWNvbG9ycyAke1xuICAgICAgICBmaWx0ZXIgPT09IGZpbHRlclR5cGVcbiAgICAgICAgICA/ICdiZy1ibHVlLTYwMCB0ZXh0LXdoaXRlIHNoYWRvdydcbiAgICAgICAgICA6ICdiZy13aGl0ZSBkYXJrOmJnLWdyYXktNzAwIHRleHQtZ3JheS03MDAgZGFyazp0ZXh0LWdyYXktMzAwIGhvdmVyOmJnLWdyYXktMTAwIGRhcms6aG92ZXI6YmctZ3JheS02MDAnXG4gICAgICB9YH1cbiAgICAgIGFyaWEtcHJlc3NlZD17ZmlsdGVyID09PSBmaWx0ZXJUeXBlfVxuICAgID5cbiAgICAgIHtjaGlsZHJlbn1cbiAgICA8L2J1dHRvbj5cbiAgKTtcblxuICByZXR1cm4gKFxuICAgIDxkaXYgY2xhc3NOYW1lPVwiYmctZ3JheS0xMDAgZGFyazpiZy1ncmF5LTkwMCBtaW4taC1zY3JlZW4gZm9udC1zYW5zIHRleHQtZ3JheS04MDAgZGFyazp0ZXh0LWdyYXktMjAwIGZsZXggaXRlbXMtc3RhcnQganVzdGlmeS1jZW50ZXIgcC00IHB0LTEyIG1kOnB0LTIwXCI+XG4gICAgICA8ZGl2IGNsYXNzTmFtZT1cInctZnVsbCBtYXgtdy0yeGxcIj5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJiZy13aGl0ZSBkYXJrOmJnLWdyYXktODAwIHJvdW5kZWQtMnhsIHNoYWRvdy0yeGwgcC02IG1kOnAtOCB0cmFuc2Zvcm0gdHJhbnNpdGlvbi1hbGwgaG92ZXI6c2NhbGUtWzEuMDFdXCI+XG4gICAgICAgICAgPGhlYWRlciBjbGFzc05hbWU9XCJtYi04XCI+XG4gICAgICAgICAgICA8aDEgY2xhc3NOYW1lPVwidGV4dC00eGwgbWQ6dGV4dC01eGwgZm9udC1leHRyYWJvbGQgdGV4dC1jZW50ZXIgYmctY2xpcC10ZXh0IHRleHQtdHJhbnNwYXJlbnQgYmctZ3JhZGllbnQtdG8tciBmcm9tLWJsdWUtNTAwIHRvLXB1cnBsZS02MDBcIj5cbiAgICAgICAgICAgICAgVG9kbyBBcHBcbiAgICAgICAgICAgIDwvaDE+XG4gICAgICAgICAgICA8cCBjbGFzc05hbWU9XCJ0ZXh0LWNlbnRlciB0ZXh0LWdyYXktNTAwIGRhcms6dGV4dC1ncmF5LTQwMCBtdC0yXCI+TWFuYWdlIHlvdXIgdGFza3Mgd2l0aCBlYXNlIGFuZCBzdHlsZS48L3A+XG4gICAgICAgICAgPC9oZWFkZXI+XG5cbiAgICAgICAgICA8Zm9ybSBvblN1Ym1pdD17aGFuZGxlQWRkVG9kb30gY2xhc3NOYW1lPVwibWItNFwiPlxuICAgICAgICAgICAgPGxhYmVsIGh0bWxGb3I9XCJuZXctdG9kby1pbnB1dFwiIGNsYXNzTmFtZT1cInNyLW9ubHlcIj5cbiAgICAgICAgICAgICAgQWRkIGEgbmV3IHRvZG9cbiAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXggaXRlbXMtY2VudGVyIGdhcC0zXCI+XG4gICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgIGlkPVwibmV3LXRvZG8taW5wdXRcIlxuICAgICAgICAgICAgICAgIHR5cGU9XCJ0ZXh0XCJcbiAgICAgICAgICAgICAgICB2YWx1ZT17bmV3VG9kb31cbiAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHNldE5ld1RvZG8oZS50YXJnZXQudmFsdWUpfVxuICAgICAgICAgICAgICAgIHBsYWNlaG9sZGVyPVwiV2hhdCBuZWVkcyB0byBiZSBkb25lP1wiXG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiZmxleC1ncm93IHAtMyBiZy1ncmF5LTUwIGRhcms6YmctZ3JheS03MDAgYm9yZGVyLTIgYm9yZGVyLWdyYXktMjAwIGRhcms6Ym9yZGVyLWdyYXktNjAwIHJvdW5kZWQteGwgZm9jdXM6b3V0bGluZS1ub25lIGZvY3VzOnJpbmctMiBmb2N1czpyaW5nLWJsdWUtNTAwIGRhcms6Zm9jdXM6cmluZy1ibHVlLTQwMCB0cmFuc2l0aW9uXCJcbiAgICAgICAgICAgICAgICBhcmlhLWludmFsaWQ9eyEhZXJyb3J9XG4gICAgICAgICAgICAgICAgYXJpYS1kZXNjcmliZWRieT1cInRvZG8tZXJyb3JcIlxuICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgICAgdHlwZT1cInN1Ym1pdFwiXG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiYmctYmx1ZS02MDAgaG92ZXI6YmctYmx1ZS03MDAgdGV4dC13aGl0ZSBmb250LWJvbGQgcC0zIHJvdW5kZWQteGwgdHJhbnNpdGlvbi1jb2xvcnMgc2hhZG93LW1kIGhvdmVyOnNoYWRvdy1sZyBmb2N1czpvdXRsaW5lLW5vbmUgZm9jdXM6cmluZy0yIGZvY3VzOnJpbmctb2Zmc2V0LTIgZm9jdXM6cmluZy1ibHVlLTUwMCBkYXJrOmZvY3VzOnJpbmctb2Zmc2V0LWdyYXktODAwXCJcbiAgICAgICAgICAgICAgICBhcmlhLWxhYmVsPVwiQWRkIG5ldyB0b2RvXCJcbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDxzdmcgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiIGNsYXNzTmFtZT1cImgtNiB3LTZcIiBmaWxsPVwibm9uZVwiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIj5cbiAgICAgICAgICAgICAgICAgIDxwYXRoIHN0cm9rZUxpbmVjYXA9XCJyb3VuZFwiIHN0cm9rZUxpbmVqb2luPVwicm91bmRcIiBzdHJva2VXaWR0aD17Mn0gZD1cIk0xMiA0djE2bTgtOEg0XCIgLz5cbiAgICAgICAgICAgICAgICA8L3N2Zz5cbiAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIHtlcnJvciAmJiAoXG4gICAgICAgICAgICAgIDxwIGlkPVwidG9kby1lcnJvclwiIGNsYXNzTmFtZT1cInRleHQtcmVkLTUwMCB0ZXh0LXNtIG10LTJcIiBhcmlhLWxpdmU9XCJwb2xpdGVcIj5cbiAgICAgICAgICAgICAgICB7ZXJyb3J9XG4gICAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICAgICl9XG4gICAgICAgICAgPC9mb3JtPlxuXG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gYmctZ3JheS0xMDAgZGFyazpiZy1ncmF5LTkwMC81MCBwLTIgcm91bmRlZC14bCBtYi02XCI+XG4gICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwidGV4dC1zbSB0ZXh0LWdyYXktNjAwIGRhcms6dGV4dC1ncmF5LTQwMCBweC0yXCI+e2FjdGl2ZVRvZG9zQ291bnR9IGl0ZW17YWN0aXZlVG9kb3NDb3VudCAhPT0gMSAmJiAncyd9IGxlZnQ8L3NwYW4+XG4gICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmbGV4IGp1c3RpZnktY2VudGVyIGdhcC0yXCI+XG4gICAgICAgICAgICAgICAgPEZpbHRlckJ1dHRvbiBmaWx0ZXJUeXBlPVwiYWxsXCI+QWxsPC9GaWx0ZXJCdXR0b24+XG4gICAgICAgICAgICAgICAgPEZpbHRlckJ1dHRvbiBmaWx0ZXJUeXBlPVwiYWN0aXZlXCI+QWN0aXZlPC9GaWx0ZXJCdXR0b24+XG4gICAgICAgICAgICAgICAgPEZpbHRlckJ1dHRvbiBmaWx0ZXJUeXBlPVwiY29tcGxldGVkXCI+Q29tcGxldGVkPC9GaWx0ZXJCdXR0b24+XG4gICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8bWFpbj5cbiAgICAgICAgICAgIDx1bCBjbGFzc05hbWU9XCJzcGFjZS15LTNcIj5cbiAgICAgICAgICAgICAge2ZpbHRlcmVkVG9kb3MubGVuZ3RoID4gMCA/IChcbiAgICAgICAgICAgICAgICBmaWx0ZXJlZFRvZG9zLm1hcCh0b2RvID0+IChcbiAgICAgICAgICAgICAgICAgIDxsaVxuICAgICAgICAgICAgICAgICAgICBrZXk9e3RvZG8uaWR9XG4gICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YGZsZXggaXRlbXMtY2VudGVyIHAtNCByb3VuZGVkLXhsIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTMwMCBncm91cCAke1xuICAgICAgICAgICAgICAgICAgICAgIHRvZG8uY29tcGxldGVkXG4gICAgICAgICAgICAgICAgICAgICAgICA/ICdiZy1ncmF5LTEwMCBkYXJrOmJnLWdyYXktODAwLzUwJ1xuICAgICAgICAgICAgICAgICAgICAgICAgOiAnYmctd2hpdGUgZGFyazpiZy1ncmF5LTcwMC81MCBzaGFkb3ctc20gaG92ZXI6c2hhZG93LW1kJ1xuICAgICAgICAgICAgICAgICAgICB9YH1cbiAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IGhhbmRsZVRvZ2dsZUNvbXBsZXRlKHRvZG8uaWQpfVxuICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YHctNiBoLTYgbXItNCByb3VuZGVkLWZ1bGwgYm9yZGVyLTIgZmxleC1zaHJpbmstMCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciB0cmFuc2l0aW9uLWFsbCAke1xuICAgICAgICAgICAgICAgICAgICAgICAgdG9kby5jb21wbGV0ZWRcbiAgICAgICAgICAgICAgICAgICAgICAgICAgPyAnYmctZ3JlZW4tNTAwIGJvcmRlci1ncmVlbi01MDAnXG4gICAgICAgICAgICAgICAgICAgICAgICAgIDogJ2JvcmRlci1ncmF5LTMwMCBkYXJrOmJvcmRlci1ncmF5LTUwMCBncm91cC1ob3Zlcjpib3JkZXItYmx1ZS01MDAnXG4gICAgICAgICAgICAgICAgICAgICAgfWB9XG4gICAgICAgICAgICAgICAgICAgICAgYXJpYS1sYWJlbD17dG9kby5jb21wbGV0ZWQgPyBgTWFyayAke3RvZG8udGV4dH0gYXMgbm90IGNvbXBsZXRlYCA6IGBNYXJrICR7dG9kby50ZXh0fSBhcyBjb21wbGV0ZWB9XG4gICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICB7dG9kby5jb21wbGV0ZWQgJiYgKFxuICAgICAgICAgICAgICAgICAgICAgICAgPHN2ZyB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCIgY2xhc3NOYW1lPVwiaC00IHctNCB0ZXh0LXdoaXRlXCIgZmlsbD1cIm5vbmVcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgIDxwYXRoIHN0cm9rZUxpbmVjYXA9XCJyb3VuZFwiIHN0cm9rZUxpbmVqb2luPVwicm91bmRcIiBzdHJva2VXaWR0aD17M30gZD1cIk01IDEzbDQgNEwxOSA3XCIgLz5cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvc3ZnPlxuICAgICAgICAgICAgICAgICAgICAgICl9XG4gICAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YGZsZXgtZ3JvdyB0ZXh0LWdyYXktNzAwIGRhcms6dGV4dC1ncmF5LTIwMCB0cmFuc2l0aW9uLWNvbG9ycyAke1xuICAgICAgICAgICAgICAgICAgICAgICAgdG9kby5jb21wbGV0ZWQgPyAnbGluZS10aHJvdWdoIHRleHQtZ3JheS00MDAgZGFyazp0ZXh0LWdyYXktNTAwJyA6ICcnXG4gICAgICAgICAgICAgICAgICAgICAgfWB9XG4gICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICB7dG9kby50ZXh0fVxuICAgICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiBoYW5kbGVEZWxldGVUb2RvKHRvZG8uaWQpfVxuICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cIm1sLTQgcC0xIHRleHQtZ3JheS00MDAgZGFyazp0ZXh0LWdyYXktNTAwIGhvdmVyOnRleHQtcmVkLTUwMCBkYXJrOmhvdmVyOnRleHQtcmVkLTQwMCBvcGFjaXR5LTAgZ3JvdXAtaG92ZXI6b3BhY2l0eS0xMDAgdHJhbnNpdGlvbi1vcGFjaXR5IGZvY3VzOm9wYWNpdHktMTAwIGZvY3VzOm91dGxpbmUtbm9uZVwiXG4gICAgICAgICAgICAgICAgICAgICAgYXJpYS1sYWJlbD17YERlbGV0ZSB0b2RvOiAke3RvZG8udGV4dH1gfVxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgPHN2ZyB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCIgY2xhc3NOYW1lPVwiaC01IHctNVwiIGZpbGw9XCJub25lXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgPHBhdGggc3Ryb2tlTGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlTGluZWpvaW49XCJyb3VuZFwiIHN0cm9rZVdpZHRoPXsyfSBkPVwiTTYgMThMMTggNk02IDZsMTIgMTJcIiAvPlxuICAgICAgICAgICAgICAgICAgICAgIDwvc3ZnPlxuICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgIDwvbGk+XG4gICAgICAgICAgICAgICAgKSlcbiAgICAgICAgICAgICAgKSA6IChcbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInRleHQtY2VudGVyIHB5LTggdGV4dC1ncmF5LTUwMCBkYXJrOnRleHQtZ3JheS00MDBcIj5cbiAgICAgICAgICAgICAgICAgIDxzdmcgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiIGNsYXNzTmFtZT1cImgtMTIgdy0xMiBteC1hdXRvIG1iLTIgdGV4dC1ncmF5LTQwMFwiIGZpbGw9XCJub25lXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiPlxuICAgICAgICAgICAgICAgICAgICA8cGF0aCBzdHJva2VMaW5lY2FwPVwicm91bmRcIiBzdHJva2VMaW5lam9pbj1cInJvdW5kXCIgc3Ryb2tlV2lkdGg9ezF9IGQ9XCJNNSA4aDE0TTUgOGEyIDIgMCAxMTAtNGgxNGEyIDIgMCAxMTAgNE01IDh2MTBhMiAyIDAgMDAyIDJoMTBhMiAyIDAgMDAyLTJWOG0tOSA0aDRcIiAvPlxuICAgICAgICAgICAgICAgICAgPC9zdmc+XG4gICAgICAgICAgICAgICAgICA8cD5Zb3UncmUgYWxsIGNhdWdodCB1cCE8L3A+XG4gICAgICAgICAgICAgICAgICB7ZmlsdGVyICE9PSAnYWxsJyAmJiA8cCBjbGFzc05hbWU9XCJ0ZXh0LXNtIG10LTFcIj5UcnkgYSBkaWZmZXJlbnQgZmlsdGVyIHRvIHNlZSBvdGhlciB0YXNrcy48L3A+fVxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgPC91bD5cbiAgICAgICAgICA8L21haW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8Zm9vdGVyIGNsYXNzTmFtZT1cInRleHQtY2VudGVyIG10LTggdGV4dC14cyB0ZXh0LWdyYXktNDAwIGRhcms6dGV4dC1ncmF5LTUwMFwiPlxuICAgICAgICAgIDxwPkFkZCwgY29tcGxldGUsIGFuZCBkZWxldGUgeW91ciB0YXNrcy48L3A+XG4gICAgICAgICAgPHA+WW91ciB0b2RvcyBhcmUgc2F2ZWQgYXV0b21hdGljYWxseSBpbiB5b3VyIGJyb3dzZXIuPC9wPlxuICAgICAgICA8L2Zvb3Rlcj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICApO1xufVxuXG5leHBvcnQgZGVmYXVsdCBBcHA7IiwibW9kdWxlLmV4cG9ydHMgPSBSZWFjdDsiLCJtb2R1bGUuZXhwb3J0cyA9IFJlYWN0RE9NOyIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0obW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBnZXREZWZhdWx0RXhwb3J0IGZ1bmN0aW9uIGZvciBjb21wYXRpYmlsaXR5IHdpdGggbm9uLWhhcm1vbnkgbW9kdWxlc1xuX193ZWJwYWNrX3JlcXVpcmVfXy5uID0gKG1vZHVsZSkgPT4ge1xuXHR2YXIgZ2V0dGVyID0gbW9kdWxlICYmIG1vZHVsZS5fX2VzTW9kdWxlID9cblx0XHQoKSA9PiAobW9kdWxlWydkZWZhdWx0J10pIDpcblx0XHQoKSA9PiAobW9kdWxlKTtcblx0X193ZWJwYWNrX3JlcXVpcmVfXy5kKGdldHRlciwgeyBhOiBnZXR0ZXIgfSk7XG5cdHJldHVybiBnZXR0ZXI7XG59OyIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCJpbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgY3JlYXRlUm9vdCB9IGZyb20gJ3JlYWN0LWRvbS9jbGllbnQnO1xuaW1wb3J0IEFwcCBmcm9tICcuL0FwcCc7XG5pbXBvcnQgJy4vaW5kZXguY3NzJztcblxuY29uc3QgY29udGFpbmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jvb3QnKTtcbmNvbnN0IHJvb3QgPSBjcmVhdGVSb290KGNvbnRhaW5lciEpO1xucm9vdC5yZW5kZXIoPEFwcCAvPik7Il0sIm5hbWVzIjpbIlJlYWN0IiwidXNlU3RhdGUiLCJ1c2VFZmZlY3QiLCJBcHAiLCJ0b2RvcyIsInNldFRvZG9zIiwibmV3VG9kbyIsInNldE5ld1RvZG8iLCJmaWx0ZXIiLCJzZXRGaWx0ZXIiLCJlcnJvciIsInNldEVycm9yIiwic3RvcmVkVG9kb3MiLCJsb2NhbFN0b3JhZ2UiLCJnZXRJdGVtIiwiSlNPTiIsInBhcnNlIiwiZXJyIiwiY29uc29sZSIsInNldEl0ZW0iLCJzdHJpbmdpZnkiLCJoYW5kbGVBZGRUb2RvIiwiZSIsInByZXZlbnREZWZhdWx0IiwidHJpbSIsIm5ld1RvZG9JdGVtIiwiaWQiLCJEYXRlIiwibm93IiwidGV4dCIsImNvbXBsZXRlZCIsImhhbmRsZVRvZ2dsZUNvbXBsZXRlIiwibWFwIiwidG9kbyIsImhhbmRsZURlbGV0ZVRvZG8iLCJmaWx0ZXJlZFRvZG9zIiwiYWN0aXZlVG9kb3NDb3VudCIsImxlbmd0aCIsIkZpbHRlckJ1dHRvbiIsImZpbHRlclR5cGUiLCJjaGlsZHJlbiIsImNyZWF0ZUVsZW1lbnQiLCJvbkNsaWNrIiwiY2xhc3NOYW1lIiwib25TdWJtaXQiLCJodG1sRm9yIiwidHlwZSIsInZhbHVlIiwib25DaGFuZ2UiLCJ0YXJnZXQiLCJwbGFjZWhvbGRlciIsInhtbG5zIiwiZmlsbCIsInZpZXdCb3giLCJzdHJva2UiLCJzdHJva2VMaW5lY2FwIiwic3Ryb2tlTGluZWpvaW4iLCJzdHJva2VXaWR0aCIsImQiLCJrZXkiLCJjcmVhdGVSb290IiwiY29udGFpbmVyIiwiZG9jdW1lbnQiLCJnZXRFbGVtZW50QnlJZCIsInJvb3QiLCJyZW5kZXIiXSwic291cmNlUm9vdCI6IiJ9