import classNames from 'classnames';
import React, { FC } from 'react';
import { A11y, Keyboard, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperProps } from 'swiper/react';
import type { SwiperOptions } from 'swiper/types';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

type CarouselType =
  | 'landscape-three-cols'
  | 'landscape-three-cols-arrows'
  | 'big-image'
  | 'standard-image'
  | 'landscape'
  | 'calendar-wrapper';

const view = (slidesPerView: number, spaceBetween = 24): SwiperOptions => ({
  slidesPerView,
  spaceBetween
});

// Mobile first, breakpoint di Bootstrap 5.2
const threeCols: SwiperOptions = {
  ...view(1),
  breakpoints: { 768: view(2), 992: view(3) }
};

const CONFIGS: Record<CarouselType, SwiperOptions> = {
  'landscape-three-cols': threeCols,
  'landscape-three-cols-arrows': { ...threeCols, navigation: true },
  'big-image': {
    ...view(1, 0),
    loop: true,
    centeredSlides: true,
    breakpoints: { 768: view(1.3), 992: view(1.5, 48) }
  },
  'standard-image': { ...threeCols, loop: true },
  landscape: view(1),
  'calendar-wrapper': {
    ...view(1, 0),
    breakpoints: { 576: view(2, 0), 768: view(3, 0), 992: view(4, 0) }
  }
};

// Da usare per mostrare i tipi del componente da usare nella documentazione dello Storybook
export const CAROUSEL_TYPES = Object.keys(CONFIGS) as CarouselType[];

const EXTRA_CLASSES: Record<CarouselType, string[]> = {
  'landscape-three-cols': ['it-carousel-landscape-abstract-three-cols', 'px-4', 'px-md-5', 'px-lg-0'],
  'landscape-three-cols-arrows': ['it-carousel-landscape-abstract-three-cols-arrow-visible', 'px-5', 'px-lg-0'],
  'big-image': ['it-carousel-landscape-abstract-three-cols', 'it-full-carousel', 'it-big-img'],
  'standard-image': ['it-carousel-landscape-abstract-three-cols', 'it-full-carousel', 'it-standard-image', 'px-5'],
  landscape: ['it-carousel-landscape-abstract', 'px-md-4'],
  'calendar-wrapper': ['it-calendar-wrapper', 'px-4', 'px-sm-0']
};

const A11Y: SwiperOptions['a11y'] = {
  prevSlideMessage: 'Slide precedente',
  nextSlideMessage: 'Slide successiva',
  firstSlideMessage: 'Vai alla prima slide',
  lastSlideMessage: 'Vai all’ultima slide',
  paginationBulletMessage: 'Vai a pagina {{index}}',
  slideLabelMessage: '{{index}} di {{slidesLength}}',
  containerRoleDescriptionMessage: 'Carosello',
  itemRoleDescriptionMessage: 'slide'
};

export interface CarouselProps extends SwiperProps {
  type: CarouselType;
  children?: React.ReactNode;
}

export const Carousel: FC<CarouselProps> = ({ className = '', type, children, ...attributes }) => {
  const config = CONFIGS[type];

  return (
    <Swiper
      modules={[A11y, Keyboard, Navigation, Pagination]}
      a11y={A11Y}
      keyboard={{ enabled: true }}
      pagination={{ clickable: true }}
      rewind={!config.loop}
      {...config}
      {...attributes}
      className={classNames('it-carousel-wrapper pb-5', className, ...EXTRA_CLASSES[type])}
    >
      {children}
    </Swiper>
  );
};
