import { act, fireEvent, screen } from '@testing-library/react';
import { Collapse } from '../src';
import { renderAct } from './helper';
import React from 'react';

const mockRaf = () =>
  jest.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
    cb(0);
    return 0;
  });

describe('Collapse component', () => {
  it('should work as container for children elements', async () => {
    await renderAct(<Collapse>Content</Collapse>);

    expect(screen.getByText('Content')).not.toBe(null);
  });

  describe('navbar mode', () => {
    it('should have tabindex="-1" on the panel', async () => {
      const { container } = await renderAct(<Collapse navbar>Content</Collapse>);
      const panel = container.querySelector('.navbar-collapsable');
      expect(panel).toHaveAttribute('tabindex', '-1');
    });

    it('should have role="dialog", aria-modal="true" and aria-label when open', async () => {
      const { container } = await renderAct(
        <Collapse navbar isOpen>
          Content
        </Collapse>
      );
      const panel = container.querySelector('.navbar-collapsable');
      expect(panel).toHaveAttribute('role', 'dialog');
      expect(panel).toHaveAttribute('aria-modal', 'true');
      expect(panel).toHaveAttribute('aria-label', 'Menu di navigazione');
    });

    it('should allow overriding aria-label via props', async () => {
      const { container } = await renderAct(
        <Collapse navbar isOpen aria-label='Navigazione principale'>
          Content
        </Collapse>
      );
      const panel = container.querySelector('.navbar-collapsable');
      expect(panel).toHaveAttribute('aria-label', 'Navigazione principale');
    });

    it('should not have role="dialog", aria-modal or aria-label when closed', async () => {
      const { container } = await renderAct(
        <Collapse navbar isOpen={false}>
          Content
        </Collapse>
      );
      const panel = container.querySelector('.navbar-collapsable');
      expect(panel).not.toHaveAttribute('role', 'dialog');
      expect(panel).not.toHaveAttribute('aria-modal');
      expect(panel).not.toHaveAttribute('aria-label');
    });

    it('should set inert on <main> when open and remove it when closed', async () => {
      const main = document.createElement('main');
      document.body.appendChild(main);

      const { rerender } = await renderAct(
        <Collapse navbar isOpen={false}>
          Content
        </Collapse>
      );
      expect(main).not.toHaveAttribute('inert');

      await act(async () => {
        rerender(
          <Collapse navbar isOpen>
            Content
          </Collapse>
        );
      });
      expect(main).toHaveAttribute('inert');

      await act(async () => {
        rerender(
          <Collapse navbar isOpen={false}>
            Content
          </Collapse>
        );
      });
      expect(main).not.toHaveAttribute('inert');

      document.body.removeChild(main);
    });

    it('should call onOverlayClick when Escape key is pressed and panel is open', async () => {
      const onOverlayClick = jest.fn();
      await renderAct(
        <Collapse navbar isOpen onOverlayClick={onOverlayClick}>
          Content
        </Collapse>
      );
      fireEvent.keyDown(document, { key: 'Escape' });
      expect(onOverlayClick).toHaveBeenCalledTimes(1);
    });

    it('should not call onOverlayClick when Escape key is pressed and panel is closed', async () => {
      const onOverlayClick = jest.fn();
      await renderAct(
        <Collapse navbar isOpen={false} onOverlayClick={onOverlayClick}>
          Content
        </Collapse>
      );
      fireEvent.keyDown(document, { key: 'Escape' });
      expect(onOverlayClick).not.toHaveBeenCalled();
    });

    it('should lock body scroll when open and restore it when closed', async () => {
      const { rerender } = await renderAct(
        <Collapse navbar isOpen={false}>
          Content
        </Collapse>
      );
      expect(document.body.style.overflow).not.toBe('hidden');

      await act(async () => {
        rerender(
          <Collapse navbar isOpen>
            Content
          </Collapse>
        );
      });
      expect(document.body.style.overflow).toBe('hidden');

      await act(async () => {
        rerender(
          <Collapse navbar isOpen={false}>
            Content
          </Collapse>
        );
      });
      expect(document.body.style.overflow).toBe('');
    });

    it('should move focus to the panel when opened', async () => {
      const raf = mockRaf();
      const { container, rerender } = await renderAct(
        <Collapse navbar isOpen={false}>
          Content
        </Collapse>
      );
      const panel = container.querySelector('.navbar-collapsable') as HTMLElement;

      await act(async () => {
        rerender(
          <Collapse navbar isOpen>
            Content
          </Collapse>
        );
      });

      expect(document.activeElement).toBe(panel);
      raf.mockRestore();
    });

    it('should restore focus to the trigger when closed', async () => {
      jest.useFakeTimers();
      const raf = mockRaf();

      const trigger = document.createElement('button');
      document.body.appendChild(trigger);
      trigger.focus();

      const { rerender } = await renderAct(
        <Collapse navbar isOpen={false}>
          Content
        </Collapse>
      );
      // flush the initial mount timer (isOpen=false fires a setTimeout too)
      act(() => {
        jest.runAllTimers();
      });

      // open: saves activeElement as trigger, then focuses panel
      await act(async () => {
        rerender(
          <Collapse navbar isOpen>
            Content
          </Collapse>
        );
      });

      // close: fires the restore-focus timer
      await act(async () => {
        rerender(
          <Collapse navbar isOpen={false}>
            Content
          </Collapse>
        );
      });
      act(() => {
        jest.runAllTimers();
      });

      expect(document.activeElement).toBe(trigger);
      document.body.removeChild(trigger);
      raf.mockRestore();
      jest.useRealTimers();
    });
  });

  describe('megamenu mode', () => {
    it('should have tabindex="-1" on the panel', async () => {
      const { container } = await renderAct(<Collapse megamenu>Content</Collapse>);
      const panel = container.querySelector('.navbar-collapsable');
      expect(panel).toHaveAttribute('tabindex', '-1');
    });

    it('should have role="dialog", aria-modal="true" and aria-label when open', async () => {
      const { container } = await renderAct(
        <Collapse megamenu isOpen>
          Content
        </Collapse>
      );
      const panel = container.querySelector('.navbar-collapsable');
      expect(panel).toHaveAttribute('role', 'dialog');
      expect(panel).toHaveAttribute('aria-modal', 'true');
      expect(panel).toHaveAttribute('aria-label', 'Menu di navigazione');
    });

    it('should set inert on <main> when open and remove it when closed', async () => {
      const main = document.createElement('main');
      document.body.appendChild(main);

      const { rerender } = await renderAct(
        <Collapse megamenu isOpen={false}>
          Content
        </Collapse>
      );
      expect(main).not.toHaveAttribute('inert');

      await act(async () => {
        rerender(
          <Collapse megamenu isOpen>
            Content
          </Collapse>
        );
      });
      expect(main).toHaveAttribute('inert');

      await act(async () => {
        rerender(
          <Collapse megamenu isOpen={false}>
            Content
          </Collapse>
        );
      });
      expect(main).not.toHaveAttribute('inert');

      document.body.removeChild(main);
    });

    it('should call onOverlayClick when Escape key is pressed and panel is open', async () => {
      const onOverlayClick = jest.fn();
      await renderAct(
        <Collapse megamenu isOpen onOverlayClick={onOverlayClick}>
          Content
        </Collapse>
      );
      fireEvent.keyDown(document, { key: 'Escape' });
      expect(onOverlayClick).toHaveBeenCalledTimes(1);
    });

    it('should lock body scroll when open and restore it when closed', async () => {
      const { rerender } = await renderAct(
        <Collapse megamenu isOpen={false}>
          Content
        </Collapse>
      );
      await act(async () => {
        rerender(
          <Collapse megamenu isOpen>
            Content
          </Collapse>
        );
      });
      expect(document.body.style.overflow).toBe('hidden');

      await act(async () => {
        rerender(
          <Collapse megamenu isOpen={false}>
            Content
          </Collapse>
        );
      });
      expect(document.body.style.overflow).toBe('');
    });
  });

  it('should append the passed className to the container', async () => {
    const { container } = await renderAct(<Collapse className='myclass'>Content</Collapse>);

    expect(container.firstChild).toHaveClass('myclass');
  });

  it('should wrapping content inside additional element when add megamenu prop', async () => {
    const { container } = await renderAct(<Collapse megamenu>Content</Collapse>);

    expect(container.getElementsByClassName('menu-wrapper').length).toBe(1);
  });

  it('should have a testId for resilient UI changes', async () => {
    const collapse = await renderAct(<Collapse testId={'test-id-collapse'}>Content</Collapse>);
    expect(collapse.getByTestId('test-id-collapse')).toBeTruthy();
  });
});
