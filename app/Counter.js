// app/Counter.js
"use client"; // 1. THIS IS REQUIRED to use useState or onClick!

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ marginTop: '2rem', padding: '1rem', border: '2px dashed #ccc', borderRadius: '8px' }}>
      <h3>Interactive Client Component</h3>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)} style={{ padding: '8px 16px', cursor: 'pointer' }}>
        Increment
      </button>
    </div>
  );
}