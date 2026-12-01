import React from 'react';
import ReactDOM from 'react-dom';
import { expect, test, vi } from 'vitest';

test('renders the HyperGAN listener and sends a ping', async () => {
  const send = vi.fn();
  vi.stubGlobal('WebSocket', class { send = send; });
  const root = document.createElement('div');
  document.body.append(root);
  try {
    const { default: App } = await import('./App');
    ReactDOM.render(<App />, root);
    expect(root.textContent).toContain('Listening for HyperGAN');
    const button = root.querySelector('button');
    expect(button.textContent).toBe('Ping');
    button.click();
    expect(send).toHaveBeenCalledWith('ping');
  } finally {
    ReactDOM.unmountComponentAtNode(root);
    root.remove();
    vi.unstubAllGlobals();
  }
});
