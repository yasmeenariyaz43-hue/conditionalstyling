import React, { useState } from 'react';

export default function ColorToggle() {
  // Use useState to store a boolean (isRed) to track current color
  const [isRed, setIsRed] = useState(true);

  // Toggle function to switch the state
  const handleToggle = () => {
    setIsRed(!isRed);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1>Conditional Styling</h1>

      {/* 
        The Div: Color changes based on the 'isRed' boolean.
        Uses conditional inline styling.
      */}
      <div 
        style={{
          width: '200px',
          height: '100px',
          margin: '20px auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '8px',
          color: 'white',
          fontWeight: 'bold',
          transition: 'background-color 0.3s ease',
          backgroundColor: isRed ? 'red' : 'blue' // Conditional Styling
        }}
      >
        I am {isRed ? 'Red' : 'Blue'}
      </div>

      <button 
        onClick={handleToggle}
        style={{ padding: '10px 20px', cursor: 'pointer' }}
      >
        Change Color
      </button>
    </div>
  );
}
