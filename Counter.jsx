import React, { Component } from 'react';

// Module 2: an interactive counter that stores its value in state.
class Counter extends Component {
  constructor(props) {
    super(props);

    // State is initialized once, in the constructor
    this.state = {
      count: 0
    };
  }

  // Never change this.state directly. setState() with an updater function
  // uses the previous value, so quick repeated clicks are all counted.
  incrementCount = () => {
    this.setState(previous => ({
      count: previous.count + 1
    }));
  }

  render() {
    return (
      <div className="counter">
        <p className="counter-value" aria-live="polite">{this.state.count}</p>
        <button className="pixel-btn pixel-btn--accent" onClick={this.incrementCount}>
          + Increment
        </button>
      </div>
    );
  }
}

export default Counter;
