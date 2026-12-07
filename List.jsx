import React, { Component } from 'react';

// Module 3: renders the items array it receives as props.
class List extends Component {
  renderList() {
    // map() turns each produce object into an <li>.
    // Every produce name is unique, so it works as a stable key.
    const items = this.props.items.map(item => (
      <li key={item.name} className="produce-item">
        <span className="produce-name">{item.name}</span>
        <span className={`produce-tag produce-tag--${item.type.toLowerCase()}`}>
          {item.type}
        </span>
      </li>
    ));

    return items;
  }

  render() {
    if (this.props.items.length === 0) {
      return <p className="empty-state">No produce matches your filters.</p>;
    }

    return (
      <ul className="produce-list">
        {this.renderList()}
      </ul>
    );
  }
}

export default List;
