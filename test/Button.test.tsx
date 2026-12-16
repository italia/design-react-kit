import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { Button } from '../src';

describe('Button component', () => {
  it('renders a button with its content and color classes', () => {
    render(
      <Button color='primary' className='custom-button'>
        Conferma
      </Button>
    );

    const button = screen.getByRole('button', { name: 'Conferma' });
    expect(button).toHaveClass('btn', 'btn-primary', 'custom-button');
  });

  it('applies outline, size, block, and icon classes', () => {
    render(
      <Button color='secondary' outline size='lg' block icon>
        Opzioni
      </Button>
    );

    expect(screen.getByRole('button', { name: 'Opzioni' })).toHaveClass(
      'btn',
      'btn-outline-secondary',
      'btn-lg',
      'd-block',
      'w-100',
      'btn-icon'
    );
  });

  it('renders as a link and forwards its attributes', () => {
    render(
      <Button tag='a' href='/continua' color='primary'>
        Continua
      </Button>
    );

    const link = screen.getByRole('link', { name: 'Continua' });
    expect(link).toHaveAttribute('href', '/continua');
    expect(link).toHaveClass('btn', 'btn-primary');
  });

  it('does not call onClick when disabled', () => {
    const onClick = jest.fn();
    render(
      <Button color='primary' disabled onClick={onClick}>
        Non disponibile
      </Button>
    );

    const button = screen.getByRole('button', { name: 'Non disponibile' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-disabled', 'true');

    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('calls onClick when enabled', () => {
    const onClick = jest.fn();
    render(
      <Button color='primary' onClick={onClick}>
        Invia
      </Button>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Invia' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders the close button variant', () => {
    render(<Button close />);

    expect(screen.getByRole('button', { name: 'close' })).toHaveClass('btn-close');
  });
});