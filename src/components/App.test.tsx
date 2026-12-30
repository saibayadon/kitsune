import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-react';

import App from './App.tsx';

describe('App', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows the greeting and the logo', async () => {
    const screen = await render(<App />);

    await expect
      .element(screen.getByRole('heading', { level: 1 }))
      .toHaveTextContent('Hello');
    await expect
      .element(screen.getByRole('img', { name: 'React logo' }))
      .toBeVisible();
  });

  it('shows a new title in the page and the tab after one second', async () => {
    const screen = await render(<App />);
    expect(document.title).toBe('The title is Hello');

    vi.advanceTimersByTime(1000);

    const heading = screen.getByRole('heading', { level: 1 });
    await expect.element(heading).toMatchTextContent(/^React \d\.\d{2}$/);
    expect(document.title).toBe(
      `The title is ${heading.element().textContent}`,
    );
  });

  it('stops the timer when it unmounts', async () => {
    const screen = await render(<App />);
    expect(vi.getTimerCount()).toBe(1);

    await screen.unmount();

    expect(vi.getTimerCount()).toBe(0);
  });
});
