import React from 'react';
import { render, screen } from '@testing-library/react';
import { Col } from '../src';

describe('Col component', () => {
  it('renderizza un elemento div con il contenuto fornito', () => {
    render(<Col>Contenuto</Col>);

    const col = screen.getByText('Contenuto');
    expect(col.tagName).toBe('DIV');
  });

  it('applica la classe col di base', () => {
    render(<Col>Contenuto</Col>);

    expect(screen.getByText('Contenuto').classList.contains('col')).toBe(true);
  });

  it('applica le classi responsive alle dimensioni indicate', () => {
    render(
      <Col xs='6' md='4' lg='3'>
        Responsive
      </Col>
    );

    const col = screen.getByText('Responsive');
    expect(col.classList.contains('col-6')).toBe(true);
    expect(col.classList.contains('col-md-4')).toBe(true);
    expect(col.classList.contains('col-lg-3')).toBe(true);
  });

  it('unisce className alle classi generate', () => {
    render(<Col className='custom-class'>Personalizzato</Col>);

    const col = screen.getByText('Personalizzato');
    expect(col.classList.contains('col')).toBe(true);
    expect(col.classList.contains('custom-class')).toBe(true);
  });

  it('supporta la scelta del tag HTML', () => {
    render(<Col tag='section'>Sezione</Col>);

    expect(screen.getByText('Sezione').tagName).toBe('SECTION');
  });

  it('trasmette attributi HTML personalizzati', () => {
    render(
      <Col data-testid='col-personalizzato' title='Informazioni'>
        Attributo
      </Col>
    );

    const col = screen.getByTestId('col-personalizzato');
    expect(col.getAttribute('title')).toBe('Informazioni');
  });
});
