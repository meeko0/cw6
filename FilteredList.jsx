import React, { Component } from 'react';
import { DropdownButton, Dropdown } from 'react-bootstrap';
import List from './List';

// Dropdown options: the event key is singular ("Vegetable") to match the
// produce data, while the label shown to the user is plural.
const TYPE_LABELS = {
  All: 'All',
  Fruit: 'Fruit',
  Vegetable: 'Vegetables'
};

// Module 4: filters the produce list by search text AND type.
class FilteredList extends Component {
  constructor(props) {
    super(props);

    this.state = {
      search: '',
      type: 'All'
    };
  }

  // Save the search text, trimmed and lowercased, so matching ignores case.
  onSearch = (event) => {
    this.setState({ search: event.target.value.trim().toLowerCase() });
  }

  // Save the selected dropdown option ("All", "Fruit" or "Vegetable").
  onFilter = (eventKey) => {
    this.setState({ type: eventKey });
  }

  // Put both filters back to their defaults. The items prop is never
  // modified, so every original item comes back in its original order.
  onReset = () => {
    this.setState({ search: '', type: 'All' });
    this.searchInput.value = '';
  }

  // An item is shown only if it passes BOTH checks.
  filterItem = (item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(this.state.search);
    const matchesType = this.state.type === 'All'
      || item.type === this.state.type;
    return matchesSearch && matchesType;
  }

  render() {
    // filter() returns a new array and leaves this.props.items untouched
    const visibleItems = this.props.items.filter(this.filterItem);

    return (
      <div className="filter-list">
        <div className="filter-controls">
          <label htmlFor="produce-search" className="visually-hidden">
            Search produce
          </label>
          <input
            id="produce-search"
            type="text"
            className="pixel-input"
            placeholder="Search..."
            onChange={this.onSearch}
            ref={input => { this.searchInput = input; }}
          />

          <DropdownButton
            id="produce-type"
            title={`Type: ${TYPE_LABELS[this.state.type]}`}
            onSelect={this.onFilter}
            variant="pixel"
          >
            <Dropdown.Item eventKey="All" active={this.state.type === 'All'}>
              All
            </Dropdown.Item>
            <Dropdown.Item eventKey="Fruit" active={this.state.type === 'Fruit'}>
              Fruit
            </Dropdown.Item>
            <Dropdown.Item eventKey="Vegetable" active={this.state.type === 'Vegetable'}>
              Vegetables
            </Dropdown.Item>
          </DropdownButton>

          <button className="pixel-btn" onClick={this.onReset}>
            Reset
          </button>
        </div>

        <p className="result-count">
          Showing {visibleItems.length} of {this.props.items.length}
        </p>

        <List items={visibleItems} />
      </div>
    );
  }
}

export default FilteredList;
