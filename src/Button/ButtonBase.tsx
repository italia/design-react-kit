/**
 * Code derived from reactstrap (https://github.com/reactstrap/reactstrap)
 * Version: v9.2.3
 * Licensed under the MIT License. See LICENSE-reactstrap for the full
 * copyright notice and license text.
 * Modifications: Componente convertito a Typescript
 */

import classNames from 'classnames';
import React, { ElementType, FC, HTMLAttributes, MouseEvent, Ref, useCallback } from 'react';
import { CSSModule } from '../types/utils';
import { mapToCssModules } from '../utils';
import CloseButton from './CloseButton';

export interface ButtonBaseProps extends HTMLAttributes<HTMLElement> {
  /** Manually set the visual state of the button to active */
  active?: boolean;
  block?: boolean;
  /** Change existing className with a new className */
  cssModule?: CSSModule;
  /** Use the button as a close button */
  close?: boolean;
  /** Change color of Button to one of the available colors */
  color?: string;
  /** Disables the button */
  disabled?: boolean;
  href?: string;
  innerRef?: Ref<HTMLElement>;
  /** Adds outline to the button */
  outline?: boolean;
  /** Make the button bigger or smaller */
  size?: string;
  /** Set a custom element for this component */
  tag?: ElementType;
}

export const ButtonBase: FC<ButtonBaseProps> = (props) => {
  const onClick = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      if (props.disabled) {
        e.preventDefault();
        return;
      }

      if (props.onClick) {
        return props.onClick(e);
      }
    },
    [props.onClick, props.disabled]
  );

  const {
    active,
    'aria-label': ariaLabel,
    block,
    className,
    close,
    cssModule,
    color = 'secondary',
    outline,
    size,
    tag = 'button',
    innerRef,
    ...attributes
  } = props;

  let Tag = tag;

  if (close) {
    return <CloseButton {...attributes} />;
  }

  const btnOutlineColor = `btn${outline ? '-outline' : ''}-${color}`;

  const classes = mapToCssModules(
    classNames(className, 'btn', btnOutlineColor, size ? `btn-${size}` : false, block ? 'd-block w-100' : false, {
      active,
      disabled: props.disabled
    }),
    cssModule
  );

  if (attributes.href && Tag === 'button') {
    Tag = 'a';
  }

  return (
    <Tag
      type={Tag === 'button' && attributes.onClick ? 'button' : undefined}
      {...attributes}
      className={classes}
      ref={innerRef}
      onClick={onClick}
      aria-label={ariaLabel}
    />
  );
};

export default ButtonBase;
