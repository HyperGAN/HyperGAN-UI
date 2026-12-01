import React from 'react';
import { render } from '@testing-library/react';

test('renders the HyperGAN listener and ping control', () => {
  const OriginalWebSocket = global.WebSocket;
  global.WebSocket = jest.fn();
  try {
    const App = require('./App').default;
    const { getByText, getByRole } = render(<App />);
    expect(getByText(/Listening for HyperGAN/)).toBeInTheDocument();
    expect(getByRole('button', { name: 'Ping' })).toBeInTheDocument();
  } finally {
    global.WebSocket = OriginalWebSocket;
  }
});
