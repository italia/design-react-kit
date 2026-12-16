import { screen } from '@testing-library/react';
import { MegamenuFooter, MegamenuHighlightColumn, MegamenuItem, preloadIcons } from '../src';
import { renderAct } from './helper';
import React from 'react';

// Icons are now async, so preload them to make it behave in an sync way
beforeAll(() => preloadIcons(['it-list']));

describe('MegamenuItem component', () => {
  it('should work as container for children elements', async () => {
    await renderAct(<MegamenuItem itemName='Label'>Content</MegamenuItem>);

    expect(screen.getByText('Content')).not.toBe(null);
  });

  it('should append the passed className to the container', async () => {
    const { container } = await renderAct(
      <MegamenuItem itemName='Label' className='myclass'>
        Content
      </MegamenuItem>
    );

    expect(container.firstChild).toHaveClass('myclass');
  });
});

describe('MegamenuFooter component', () => {
  it('should work as container for children elements', async () => {
    await renderAct(<MegamenuFooter>Content</MegamenuFooter>);

    expect(screen.getByText('Content')).not.toBe(null);
  });

  it('should append the passed className to the container', async () => {
    const { container } = await renderAct(<MegamenuFooter className='myclass'>Content</MegamenuFooter>);

    expect(container.firstChild).toHaveClass('myclass');
  });
});

describe('MegamenuHighlightColumn component', () => {
  it('should work as container for children elements', async () => {
    await renderAct(<MegamenuHighlightColumn>Content</MegamenuHighlightColumn>);

    expect(screen.getByText('Content')).not.toBe(null);
  });

  it('should wrapping content inside additional element when add description prop', async () => {
    const { container } = await renderAct(<MegamenuHighlightColumn description>Content</MegamenuHighlightColumn>);

    expect(container.getElementsByClassName('description-content').length).toBe(1);
  });
});
