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

export interface ButtonGroupProps extends HTMLAttributes<HTMLElement> {
  /** Change underlying component's CSS base class name */
  cssModule?: CSSModule;
  /** Make the button bigger or smaller */
  size?: string;
  /** Set a custom element for this component */
  tag?: ElementType;
  /** Make button group vertical */
  vertical?: boolean;
}

export const ButtonGroup: FC<ButtonGroupProps> = (props) => {
  const { className, cssModule, size, vertical, tag: Tag = 'div', ...attributes } = props;

  const classes = mapToCssModules(
    classNames(className, size ? 'btn-group-' + size : false, vertical ? 'btn-group-vertical' : 'btn-group'),
    cssModule
  );

  return <Tag {...{ role: 'group', ...attributes }} className={classes} />;
};

export default ButtonGroup;
