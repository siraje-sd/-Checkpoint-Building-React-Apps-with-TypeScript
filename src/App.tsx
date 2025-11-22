import React from 'react';
import Greeting from './components/Greeting';
import Counter from './components/Counter';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="app">
      <header className="app-header">
        <h1>React TypeScript Checkpoint</h1>
        <p>Demonstrating Functional and Class Components with TypeScript</p>
      </header>
      
      <main className="app-main">
        <section className="component-section">
          <h2>Functional Component: Greeting</h2>
          <Greeting name="TypeScript Developer" />
        </section>
        
        <section className="component-section">
          <h2>Class Component: Counter</h2>
          <Counter />
        </section>
      </main>
    </div>
  );
};

export default App;

