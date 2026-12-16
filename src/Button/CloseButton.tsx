/**
 * Code derived from reactstrap (https://github.com/reactstrap/reactstrap)
 * Version: v9.2.3
 * Licensed under the MIT License. See LICENSE-reactstrap for the full
 * copyright notice and license text.
 * Modifications: Componente convertito a Typescript
 */

import classNames from 'classnames';
import React, { ButtonHTMLAttributes, FC, Ref } from 'react';
import type { CSSModule } from 'reactstrap/types/lib/utils';
import { mapToCssModules } from '../utils';

export interface CloseButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Disable the button if needed */
  active?: boolean;
  /** Change the variant to white */
  variant?: 'white';
  cssModule?: CSSModule;
  innerRef?: Ref<HTMLButtonElement>;
}

export const CloseButton: FC<CloseButtonProps> = (props) => {
  const { className, cssModule, variant, innerRef, ...attributes } = props;

  const classes = mapToCssModules(
    classNames(className, 'btn-close', variant && `btn-close-${variant}`),
    cssModule
  );

  return <button ref={innerRef} type='button' className={classes} {...{ 'aria-label': 'close', ...attributes }} />;
};

export default CloseButton;
