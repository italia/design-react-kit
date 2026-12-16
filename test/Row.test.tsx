import React from 'react';
import { render, screen } from '@testing-library/react';

import { Row } from '../src';

describe('Row component', () => {
  it('renders a row with its content', () => {
    render(<Row>Contenuto della riga</Row>);

    const row = screen.getByText('Contenuto della riga');
    expect(row).toBeInTheDocument();
    expect(row).toHaveClass('row');
  });

  it('forwards additional props and custom classes', () => {
    render(
      <Row className='custom-row' data-testid='row'>
        Riga personalizzata
      </Row>
    );

    const row = screen.getByTestId('row');
    expect(row).toHaveClass('row');
    expect(row).toHaveClass('custom-row');
  });
});
