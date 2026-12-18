import React, { ElementType, FC, HTMLAttributes } from 'react';
import classNames from 'classnames';

import { Icon } from '../Icon/Icon';

export interface HeaderSearchProps extends HTMLAttributes<HTMLElement> {
  /** Classi aggiuntive da usare per il componente HeaderSearch */
  className?: string;
  /** Etichetta di testo da applicare all'elemento. In caso di stringa vuota non verrà mostrato alcun testo */
  label: string;
  /** Nome dell'icona da utilizzare */
  iconName: string;
  /** Indirizzo di indirizzamento al click dell'icona */
  href?: string;
  /** Componente da usare per il link, ad esempio il componente Link di un router (Next.js, React Router) per la navigazione lato client. Riceve `href`, `className` e `aria-label`. */
  tag?: ElementType;
  testId?: string;
}

export const HeaderSearch: FC<HeaderSearchProps> = ({
  className,
  label,
  href,
  iconName = 'it-search',
  tag: Tag = 'a',
  testId,
  ...attributes
}) => {
  const classes = classNames('it-search-wrapper', className);
  return (
    <div className={classes} {...attributes} data-testid={testId}>
      {label && <span className='d-none d-md-block'>{label}</span>}
      <Tag className='search-link rounded-icon' aria-label={label} href={href}>
        <Icon icon={iconName} />
      </Tag>
    </div>
  );
};
