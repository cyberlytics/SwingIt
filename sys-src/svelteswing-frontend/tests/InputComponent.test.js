import {render, screen} from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import {expect, test} from 'vitest';

import InputComponent from '../src/lib_svelte/authentication/InputComponent.svelte';

// Tests if the InputComponent renders correctly with the given props
test('renders with correct title and type', () => {
  render(InputComponent, { props: { title: 'Test Title', type: 'text' } });

  // Check if the input field is in the document
  const labelElement = screen.getByLabelText('Test Title');
  expect(labelElement).toBeInTheDocument();

  // Check if the input field has the correct type
  const inputElement = screen.getByRole('textbox', { name: 'Test Title' });
  expect(inputElement).toHaveAttribute('type', 'text');
});

// Test bidirectional binding of userInput prop
test('updates userInput when typing into the input field', async () => {
  render(InputComponent, {
    props: {
      title: 'Username',
      type: 'text',
      userInput: '' 
    }
  });

  const inputElement = screen.getByLabelText('Username');

  // Check if the input field has the initial value
  expect(inputElement).toHaveValue('');

  // Simulate user typing into the input field
  await userEvent.type(inputElement, 'New Value');

  // Ceck if the input field has the new value
  expect(inputElement).toHaveValue('New Value');
});

// Tests passowrd input type
test('renders a password input correctly', () => {
  render(InputComponent, { props: { title: 'Secret', type: 'password' } });

  const inputElement = screen.getByLabelText('Secret');
  expect(inputElement).toHaveAttribute('type', 'password');
  expect(inputElement).toBeInTheDocument();
});

// Tests if the input has a placeholder
test('input has a name attribute', () => {
  render(InputComponent, { props: { title: 'Email', type: 'email' } });
  const inputElement = screen.getByLabelText('Email');
  expect(inputElement).toHaveAttribute('name', 'TextInput');
});

// Tests if the input has a placeholder
test('label is correctly associated with input', () => {
    render(InputComponent, { props: { title: 'Name', type: 'text' } });
    const label = screen.getByText('Name');
    const input = screen.getByLabelText('Name'); 

    expect(label.getAttribute('for')).toBe(input.getAttribute('id')); 
});