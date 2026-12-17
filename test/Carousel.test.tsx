import React from 'react';
import { render, screen } from '@testing-library/react';

import { Card, Carousel, CarouselSlide, ResponsiveImage } from '../src';

jest.mock('swiper/modules', () => ({
  A11y: {},
  Keyboard: {},
  Navigation: {},
  Pagination: {},
}));

jest.mock('swiper/react', () => {
  const React = require('react');

  return {
    Swiper: ({
      children,
      className,
      slidesPerView,
      spaceBetween,
      breakpoints,
      navigation,
      loop,
      rewind,
      centeredSlides,
      modules,
      a11y,
      keyboard,
      pagination,
      ...attributes
    }: React.PropsWithChildren<Record<string, unknown>>) =>
      React.createElement(
        'div',
        {
          'data-testid': 'swiper',
          'data-slides-per-view': slidesPerView,
          'data-space-between': spaceBetween,
          'data-breakpoints': breakpoints ? JSON.stringify(breakpoints) : undefined,
          'data-navigation': String(Boolean(navigation)),
          'data-loop': String(Boolean(loop)),
          'data-rewind': String(Boolean(rewind)),
          className,
          ...attributes,
        },
        children,
      ),
    SwiperSlide: ({ children, className }: React.PropsWithChildren<{ className?: string }>) =>
      React.createElement(
        'div',
        { className },
        React.createElement('div', { className: 'it-single-slide-wrapper h-100' }, children),
      ),
  };
});

const carouselSlide = (
  <CarouselSlide>
    <Card rounded shadow={'sm'}>
      <h3 className='it-card-title'>
        <a href='#'>Titolo del contenuto</a>
      </h3>
      <div className='it-card-body'>
        <p className='it-card-text'>Questo è un testo breve.</p>
      </div>
      <footer className='it-card-related it-card-footer'>
        <time className='it-card-date' dateTime='2025-04-22'>
          22 aprile 2025
        </time>
      </footer>
    </Card>
  </CarouselSlide>
);

const createSlides = (count: number) => Array.from({ length: count }, (_, index) => (
  <CarouselSlide key={index}>
    <span>Slide {index + 1}</span>
  </CarouselSlide>
));

describe('Carousel', () => {
  it('renders children and applies the landscape-three-cols-arrows classes', () => {
    const { container } = render(
      <Carousel type='landscape-three-cols-arrows' className='custom-carousel'>
        {createSlides(10)}
      </Carousel>,
    );

    expect(screen.getByTestId('swiper')).toHaveClass(
      'it-carousel-wrapper',
      'pb-5',
      'custom-carousel',
      'it-carousel-landscape-abstract-three-cols-arrow-visible',
      'px-5',
      'px-lg-0',
    );
    expect(container.querySelectorAll('.swiper-slide')).toHaveLength(0);
    expect(screen.getByText('Slide 1')).toBeInTheDocument();
    expect(screen.getByText('Slide 10')).toBeInTheDocument();
  });

  it('renders the three-column responsive configuration', () => {
    render(
      <Carousel type='landscape-three-cols'>
        {createSlides(3)}
      </Carousel>,
    );

    const swiper = screen.getByTestId('swiper');
    expect(swiper).toHaveAttribute('data-slides-per-view', '1');
    expect(swiper).toHaveAttribute('data-space-between', '24');
    expect(swiper).toHaveAttribute(
      'data-breakpoints',
      JSON.stringify({ 768: { slidesPerView: 2, spaceBetween: 24 }, 992: { slidesPerView: 3, spaceBetween: 24 } }),
    );
    expect(swiper).toHaveAttribute('data-navigation', 'false');
  });

  it('enables navigation for the arrows variant', () => {
    render(<Carousel type='landscape-three-cols-arrows'>{createSlides(2)}</Carousel>);

    expect(screen.getByTestId('swiper')).toHaveAttribute('data-navigation', 'true');
  });

  it('applies the landscape configuration and classes', () => {
    render(
      <Carousel type='landscape'>
        <CarouselSlide>
          <Card image inline rounded shadow={'sm'}>
            <span>Contenuto editoriale</span>
          </Card>
        </CarouselSlide>
      </Carousel>,
    );

    const swiper = screen.getByTestId('swiper');
    expect(swiper).toHaveClass('it-carousel-landscape-abstract', 'px-md-4');
    expect(swiper).toHaveAttribute('data-slides-per-view', '1');
    expect(screen.getByText('Contenuto editoriale')).toBeInTheDocument();
  });

  it('renders the card and responsive image slide content', () => {
    render(
      <Carousel type='big-image'>
        <CarouselSlide>
          <Card inline image rounded>
            <ResponsiveImage
              src='https://placeholderimage.eu/api/city/800/600'
              alt='Alternative Text'
              title='Image Title'
            />
          </Card>
        </CarouselSlide>
      </Carousel>,
    );

    expect(screen.getByRole('img', { name: 'Alternative Text' })).toBeInTheDocument();
  });

  it('passes custom attributes to Swiper', () => {
    render(
      <Carousel type='landscape' id='carousel-id' aria-label='Galleria'>
        {carouselSlide}
      </Carousel>,
    );

    const swiper = screen.getByTestId('swiper');
    expect(swiper).toHaveAttribute('id', 'carousel-id');
    expect(swiper).toHaveAttribute('aria-label', 'Galleria');
  });
});

describe('CarouselSlide', () => {
  it('applies the slide and inner wrapper classes', () => {
    render(
      <CarouselSlide>
        <span>Contenuto slide</span>
      </CarouselSlide>,
    );

    const slideContent = screen.getByText('Contenuto slide');
    expect(slideContent.parentElement).toHaveClass('it-single-slide-wrapper', 'h-100');
    expect(slideContent.closest('.h-auto')).toBeInTheDocument();
  });
});
