import React, { useState } from 'react';

const App: React.FC = () => {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Hello React Sandbox!</h1>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
      <div style={{ marginTop: '20px' }}>
        <p>Edit this code in the editor to see changes!</p>
      </div>
    </div>
  );
};

export default App;