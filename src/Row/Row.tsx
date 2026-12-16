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

export type RowColSize = number | string;

export interface RowProps extends HTMLAttributes<HTMLElement> {
  [key: string]: unknown;
  tag?: ElementType;
  noGutters?: boolean;
  cssModule?: CSSModule;
  xs?: RowColSize;
  sm?: RowColSize;
  md?: RowColSize;
  lg?: RowColSize;
  xl?: RowColSize;
  xxl?: RowColSize;
  widths?: string[];
}

export type RowAttributes = RowProps & Record<string, unknown>;

const rowColWidths = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl'];

export const Row: FC<RowProps> = (props) => {
  const { className, cssModule, noGutters, tag: Tag = 'div', widths = rowColWidths, ...attributes } = props;

  const colClasses: string[] = [];

  widths.forEach((colWidth, i) => {
    const colSize = props[colWidth] as RowColSize | undefined;

    delete attributes[colWidth];

    if (!colSize) {
      return;
    }

    const isXs = !i;
    colClasses.push(isXs ? `row-cols-${colSize}` : `row-cols-${colWidth}-${colSize}`);
  });

  const classes = mapToCssModules(classNames(className, noGutters ? 'gx-0' : null, 'row', colClasses), cssModule);

  return <Tag {...attributes} className={classes} />;
};

export default Row;
