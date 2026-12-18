import React from 'react';
import { render } from '@testing-library/react';


import { Header, HeaderSearch } from '../src';

// Test for regressions #801
test('Should not have a theme set by default', () => {
  const { container } = render(<Header type='center' />);
  expect(container.firstChild).not.toHaveClass('theme-light');
});

test('Should respect the theme passed', () => {
  const { container, rerender } = render(<Header type='center' theme='light' />);
  expect(container.firstChild).toHaveClass('theme-light');

  rerender(<Header type='center' theme='dark' />);
  expect(container.firstChild).toHaveClass('theme-dark');
});

it('should have a testId for resilient UI changes', () => {
  const header = render(<Header type='center' testId={'test-id-header'} />);
  expect(header.getByTestId('test-id-header')).toBeTruthy();
});

describe('HeaderSearch', () => {
  it('should render a plain link by default', () => {
    const { getByRole } = render(<HeaderSearch label='Cerca' iconName='it-search' href='/cerca' />);
    const link = getByRole('link', { name: 'Cerca' });
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', '/cerca');
    expect(link).toHaveClass('search-link', 'rounded-icon');
  });

  it('should render the link with a custom component passed as tag', () => {
    const RouterLink = ({ href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
      <a data-router-link href={href} {...props} />
    );
    const { getByRole } = render(<HeaderSearch label='Cerca' iconName='it-search' href='/cerca' tag={RouterLink} />);
    const link = getByRole('link', { name: 'Cerca' });
    expect(link).toHaveAttribute('data-router-link');
    expect(link).toHaveAttribute('href', '/cerca');
    expect(link).toHaveClass('search-link', 'rounded-icon');
    expect(link.querySelector('svg')).toBeTruthy();
  });
});
