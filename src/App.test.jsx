import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, test, vi } from 'vitest';

test('renders the HyperGAN listener and sends a ping', async () => {
  const send = vi.fn();
  vi.stubGlobal('WebSocket', class { send = send; });
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  const container = document.createElement('div');
  document.body.append(container);
  const root = createRoot(container);
  try {
    const { default: App } = await import('./App');
    await act(async () => root.render(<App />));
    expect(container.textContent).toContain('Listening for HyperGAN');
    const button = container.querySelector('button');
    expect(button.textContent).toBe('Ping');
    await act(async () => button.click());
    expect(send).toHaveBeenCalledWith('ping');
  } finally {
    await act(async () => root.unmount());
    container.remove();
    vi.unstubAllGlobals();
  }
});
