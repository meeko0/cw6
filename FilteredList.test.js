import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react';
import FilteredList from './FilteredList';

// Acceptance evidence for the "Commuting Filters" mission:
// search and type filters give the same result in either order,
// and Reset restores every item without changing the source array.

global.IS_REACT_ACT_ENVIRONMENT = true;

const produce = [
  { name: 'Apple', type: 'Fruit' },
  { name: 'Banana', type: 'Fruit' },
  { name: 'Carrot', type: 'Vegetable' },
  { name: 'Broccoli', type: 'Vegetable' },
  { name: 'Orange', type: 'Fruit' },
  { name: 'Spinach', type: 'Vegetable' }
];
const ALL_NAMES = produce.map(item => item.name);

let container;
let root;

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root.render(<FilteredList items={produce} />);
  });
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

// Helpers that drive the real UI
const shownNames = () =>
  [...container.querySelectorAll('.produce-name')].map(el => el.textContent);

const typeSearch = (text) => {
  const input = container.querySelector('#produce-search');
  const setValue = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype, 'value'
  ).set;
  act(() => {
    setValue.call(input, text);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
};

const chooseType = async (label) => {
  await act(async () => {
    container.querySelector('#produce-type').click();
  });
  const option = [...document.querySelectorAll('.dropdown-item')]
    .find(el => el.textContent === label);
  await act(async () => {
    option.click();
  });
};

const clickReset = () => {
  const reset = [...container.querySelectorAll('button')]
    .find(el => el.textContent === 'Reset');
  act(() => {
    reset.click();
  });
};

test('shows every item at first', async () => {
  expect(shownNames()).toEqual(ALL_NAMES);
});

test('matching case: search then type equals type then search', async () => {
  typeSearch('an');
  await chooseType('Fruit');
  const searchFirst = shownNames();

  clickReset();
  await chooseType('Fruit');
  typeSearch('an');
  const typeFirst = shownNames();

  expect(searchFirst).toEqual(['Banana', 'Orange']);
  expect(typeFirst).toEqual(searchFirst);
});

test('empty case: search then type equals type then search', async () => {
  typeSearch('apple');
  await chooseType('Vegetables');
  const searchFirst = shownNames();

  clickReset();
  await chooseType('Vegetables');
  typeSearch('apple');
  const typeFirst = shownNames();

  expect(searchFirst).toEqual([]);
  expect(typeFirst).toEqual([]);
  expect(container.querySelector('.empty-state')).not.toBeNull();
});

test('search is trimmed and case-insensitive', async () => {
  typeSearch('  CARROT ');
  expect(shownNames()).toEqual(['Carrot']);
});

test('search is kept when only the type changes', async () => {
  typeSearch('a');
  await chooseType('Vegetables');
  expect(shownNames()).toEqual(['Carrot', 'Spinach']);

  await chooseType('All');
  expect(container.querySelector('#produce-search').value).toBe('a');
  expect(shownNames()).toEqual(['Apple', 'Banana', 'Carrot', 'Orange', 'Spinach']);
});

test('reset restores every item in its original order, source untouched', async () => {
  const before = JSON.stringify(produce);

  typeSearch('o');
  await chooseType('Fruit');
  clickReset();

  expect(shownNames()).toEqual(ALL_NAMES);
  expect(container.querySelector('#produce-search').value).toBe('');
  expect(container.querySelector('#produce-type').textContent).toBe('Type: All');
  expect(JSON.stringify(produce)).toBe(before);
});
