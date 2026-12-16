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

export type ColumnSize = boolean | number | string;
export interface ColumnObject {
  size?: ColumnSize;
  order?: string | number;
  offset?: string | number;
}
export type ColumnProp = ColumnSize | ColumnObject;

export interface ColProps extends HTMLAttributes<HTMLDivElement> {
  [key: string]: unknown;
  tag?: ElementType;
  cssModule?: CSSModule;
  xs?: ColumnProp;
  sm?: ColumnProp;
  md?: ColumnProp;
  lg?: ColumnProp;
  xl?: ColumnProp;
  xxl?: ColumnProp;
  widths?: string[];
}

export type ColAttributes = ColProps & Record<string, unknown>;

const colWidths = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl'];

const isObject = (value: unknown): value is ColumnObject =>
  value !== null && (typeof value === 'object' || typeof value === 'function');

const getColumnSizeClass = (isXs: boolean, colWidth: string, colSize: ColumnSize | undefined) => {
  if (colSize === true || colSize === '') {
    return isXs ? 'col' : `col-${colWidth}`;
  }
  if (colSize === 'auto') {
    return isXs ? 'col-auto' : `col-${colWidth}-auto`;
  }

  return isXs ? `col-${colSize}` : `col-${colWidth}-${colSize}`;
};

export const getColumnClasses = (attributes: ColAttributes, cssModule?: CSSModule, widths: string[] = colWidths) => {
  const modifiedAttributes = attributes;
  const colClasses: string[] = [];

  widths.forEach((colWidth, i) => {
    const columnProp = modifiedAttributes[colWidth] as ColumnProp | undefined;

    delete modifiedAttributes[colWidth];

    if (!columnProp && columnProp !== '') {
      return;
    }

    const isXs = !i;

    if (isObject(columnProp)) {
      const colSizeInterfix = isXs ? '-' : `-${colWidth}-`;
      const colClass = getColumnSizeClass(isXs, colWidth, columnProp.size);

      colClasses.push(
        mapToCssModules(
          classNames({
            [colClass]: columnProp.size || columnProp.size === '',
            [`order${colSizeInterfix}${columnProp.order}`]: columnProp.order || columnProp.order === 0,
            [`offset${colSizeInterfix}${columnProp.offset}`]: columnProp.offset || columnProp.offset === 0
          }),
          cssModule
        )
      );
    } else {
      const colClass = getColumnSizeClass(isXs, colWidth, columnProp);
      colClasses.push(colClass);
    }
  });

  return {
    colClasses,
    modifiedAttributes
  };
};

export const Col: FC<ColProps> = (props) => {
  const { className, cssModule, widths = colWidths, tag: Tag = 'div', ...attributes } = props;

  const { modifiedAttributes, colClasses } = getColumnClasses(attributes as ColAttributes, cssModule, widths);

  if (!colClasses.length) {
    colClasses.push('col');
  }

  const classes = mapToCssModules(classNames(className, colClasses), cssModule);

  return <Tag {...modifiedAttributes} className={classes} />;
};
export default Col;
