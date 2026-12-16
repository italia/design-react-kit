import React from 'react';
import { render, screen } from '@testing-library/react';
import { ButtonToolbar } from '../src';

describe('ButtonToolbar', () => {
  it('renders a toolbar containing its children', () => {
    render(
      <ButtonToolbar aria-label="Actions">
        <button type="button">One</button>
        <button type="button">Two</button>
      </ButtonToolbar>
    );

    const toolbar = screen.getByRole('toolbar', { name: 'Actions' });

    expect(toolbar).toBeTruthy();
    expect(toolbar.classList.contains('btn-toolbar')).toBe(true);
    expect(screen.getByRole('button', { name: 'One' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Two' })).toBeTruthy();
  });

  it('forwards additional attributes and custom classes', () => {
    const { container } = render(
      <ButtonToolbar className="custom-toolbar" data-testid="toolbar">
        <span>Content</span>
      </ButtonToolbar>
    );

    const toolbar = container.querySelector('[data-testid="toolbar"]');

    expect(toolbar).toBeTruthy();
    expect(toolbar?.classList.contains('btn-toolbar')).toBe(true);
    expect(toolbar?.classList.contains('custom-toolbar')).toBe(true);
  });
});
