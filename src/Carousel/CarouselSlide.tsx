import React from 'react';
import { SwiperSlide } from 'swiper/react';

export const CarouselSlide: React.FC<JSX.IntrinsicElements['li']> = ({ children }) => (
  <SwiperSlide className='h-auto'>
    <div className='it-single-slide-wrapper h-100'>{children}</div>
  </SwiperSlide>
);

// Necessario: Swiper riconosce le slide dal displayName
CarouselSlide.displayName = 'CarouselSwiperSlide';
