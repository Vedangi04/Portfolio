import React, { useState, useEffect, useRef } from 'react';

const TerminalController = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    "VEDANGI.OS [Version 2.0.4]",
    "(c) 2026 Vedangi Sawant. All rights reserved.",
    "",
    "Type 'help' to see available commands."
  ]);
  const bottomRef = useRef(null);

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const cmd = input.trim().toLowerCase();
      let response = "";

      switch (cmd) {
        case 'help':
          response = "AVAILABLE COMMANDS: [about] [experience] [projects] [contact] [clear]";
          break;
        case 'about':
          response = "Vedangi Sawant | Eng. Leadership | Bridging Tech & Business.";
          break;
        case 'experience':
          response = "EXP: NYU Researcher (2025), IISE Director (2025), You.com Ambassador (2024).";
          break;
        case 'projects':
          response = "PROJECTS: Energy Analytics, AWS Safety Cloud, AI Recommendation Engine.";
          break;
        case 'contact':
          response = "EMAIL: vedangisawant04@gmail.com | LINKEDIN: /in/vedangi-sawant";
          break;
        case 'clear':
          setHistory([]);
          setInput('');
          return;
        default:
          response = `'${input}' is not recognized. Type 'help'.`;
      }

      setHistory([...history, `> ${input}`, response]);
      setInput('');
    }
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  return (
    <div style={{ fontFamily: 'monospace', color: '#0f0', padding: '20px', height: '100%', overflowY: 'auto' }}>
      {history.map((line, i) => <div key={i} style={{ marginBottom: '5px' }}>{line}</div>)}
      <div style={{ display: 'flex' }}>
        <span style={{ marginRight: '10px' }}>{'>'}</span>
        <input 
          autoFocus
          type="text" 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          onKeyDown={handleCommand}
          style={{ background: 'transparent', border: 'none', color: '#0f0', outline: 'none', width: '100%', fontFamily: 'monospace', fontSize: '1rem' }}
        />
      </div>
      <div ref={bottomRef} />
    </div>
  );
};

export default TerminalController;