/**
 * Code derived from reactstrap (https://github.com/reactstrap/reactstrap)
 * Version: v9.2.3
 * Licensed under the MIT License. See LICENSE-reactstrap for the full
 * copyright notice and license text.
 * Modifications: Componente convertito a Typescript
 */

import classNames from 'classnames';
import React, { ElementType, FC, HTMLAttributes } from 'react';
import type { CSSModule } from '../types/utils';
import { mapToCssModules } from '../utils';

export interface ButtonToolbarProps extends HTMLAttributes<HTMLElement> {
  /** Change existing className with a new className */
  cssModule?: CSSModule;
  /** Set a custom element for this component */
  tag?: ElementType;
}

export const ButtonToolbar: FC<ButtonToolbarProps> = (props) => {
  const { className, cssModule, tag: Tag = 'div', ...attributes } = props;

  const classes = mapToCssModules(classNames(className, 'btn-toolbar'), cssModule);

  return <Tag {...{ role: 'toolbar', ...attributes }} className={classes} />;
};

export default ButtonToolbar;
