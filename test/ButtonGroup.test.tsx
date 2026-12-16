import React from 'react';
import { render, screen } from '@testing-library/react';
import { ButtonGroup } from '../src';

describe('ButtonGroup', () => {
  it('renders a group with its buttons', () => {
    render(
      <ButtonGroup>
        <button type='button'>Uno</button>
        <button type='button'>Due</button>
      </ButtonGroup>
    );

    expect(screen.getByRole('group')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Uno' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Due' })).toBeInTheDocument();
  });

  it('forwards props and custom classes', () => {
    render(
      <ButtonGroup aria-label='Azioni' className='custom' size='lg'>
        <button type='button'>Azione</button>
      </ButtonGroup>
    );

    const group = screen.getByRole('group', { name: 'Azioni' });
    expect(group).toHaveClass('btn-group');
    expect(group).toHaveClass('btn-group-lg');
    expect(group).toHaveClass('custom');
  });

  it('supports vertical layout', () => {
    render(
      <ButtonGroup vertical>
        <button type='button'>Sopra</button>
        <button type='button'>Sotto</button>
      </ButtonGroup>
    );

    expect(screen.getByRole('group')).toHaveClass('btn-group-vertical');
  });
});
