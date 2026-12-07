import React, { Component } from 'react';
import './App.css';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';

// Produce data lives in App, the parent, and is passed down as props.
const produce = [
  { name: 'Apple', type: 'Fruit' },
  { name: 'Banana', type: 'Fruit' },
  { name: 'Carrot', type: 'Vegetable' },
  { name: 'Broccoli', type: 'Vegetable' },
  { name: 'Orange', type: 'Fruit' },
  { name: 'Spinach', type: 'Vegetable' }
];

// Module 5: the main application, which brings every component together.
class App extends Component {
  render() {
    return (
      <div className="App">
        <header className="app-header">
          <p className="eyebrow">CW6 · React Components</p>
          <HelloWorld />
        </header>

        <main className="app-grid">
          <section className="panel" aria-labelledby="counter-heading">
            <h2 id="counter-heading" className="section-label">Counter</h2>
            <Counter />
          </section>

          <section className="panel" aria-labelledby="produce-heading">
            <h2 id="produce-heading" className="section-label">Produce</h2>
            <FilteredList items={produce} />
          </section>
        </main>
      </div>
    );
  }
}

export default App;
