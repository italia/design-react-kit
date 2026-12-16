import { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import {
  Button,
  ButtonGroup,
  ButtonToolbar,
  Dropdown,
  DropdownMenu,
  DropdownToggle,
  LinkList,
  LinkListItem
} from '../../src';

const colors = ['primary', 'secondary', 'success', 'info', 'danger', 'warning', 'link'];

const meta: Meta<typeof ButtonGroup> = {
  title: 'Documentazione/Componenti/ButtonGroup',
  component: ButtonGroup,
  parameters: {
    layout: 'centered'
  }
};

export default meta;

type Story = StoryObj<typeof Button>;

export const EsempioInterattivo: Story = {
  render: ({ ...args }) => {
    return (
      <ButtonGroup>
        <Button {...args}>Left</Button>
        <Button {...args}>Middle</Button>
        <Button {...args}>Right</Button>
      </ButtonGroup>
    );
  },
  args: {
    color: 'primary'
  },
  argTypes: {
    color: {
      control: 'select',
      options: colors
    }
  }
};

export const ColoriDiversi: Story = {
  render: () => {
    return (
      <ButtonGroup>
        <Button color='danger'>Left</Button>
        <Button color='warning'>Middle</Button>
        <Button color='success'>Right</Button>
      </ButtonGroup>
    );
  }
};

const RadioAndCheckButtonGroupHooks = () => {
  const [cSelected, setCSelected] = useState<number[]>([]);
  const [rSelected, setRSelected] = useState<number | null>(null);

  const onCheckboxBtnClick = (selected: number) => {
    const index = cSelected.indexOf(selected);
    if (index < 0) {
      cSelected.push(selected);
    } else {
      cSelected.splice(index, 1);
    }
    setCSelected([...cSelected]);
  };

  return (
    <div>
      <h5>Radio Buttons</h5>
      <ButtonGroup>
        <Button color='primary' onClick={() => setRSelected(1)} outline={rSelected !== 1}>
          Radio 1
        </Button>
        <Button color='primary' onClick={() => setRSelected(2)} outline={rSelected !== 2}>
          Radio 2
        </Button>
        <Button color='primary' onClick={() => setRSelected(3)} outline={rSelected !== 3}>
          Radio 3
        </Button>
      </ButtonGroup>
      <p>Selected: {rSelected}</p>

      <h5>Checkbox Buttons</h5>
      <ButtonGroup>
        <Button color='primary' onClick={() => onCheckboxBtnClick(1)} outline={!cSelected.includes(1)}>
          Checkbox 1
        </Button>
        <Button color='primary' onClick={() => onCheckboxBtnClick(2)} outline={!cSelected.includes(2)}>
          Checkbox 2
        </Button>
        <Button color='primary' onClick={() => onCheckboxBtnClick(3)} outline={!cSelected.includes(3)}>
          Checkbox 3
        </Button>
      </ButtonGroup>
      <p>Selected: {JSON.stringify(cSelected)}</p>
    </div>
  );
};

export const RadioAndCheckButtonGroup: Story = {
  render: () => {
    return <RadioAndCheckButtonGroupHooks />;
  },
  parameters: {
    layout: 'centered',
    docs: {
      canvas: { sourceState: 'none' }
    }
  }
};

export const Toolbar: Story = {
  render: () => {
    return (
      <ButtonToolbar>
        <ButtonGroup className='me-2'>
          <Button color='primary'>1</Button>
          <Button color='primary'>2</Button>
          <Button color='primary'>3</Button>
          <Button color='primary'>4</Button>
        </ButtonGroup>
        <ButtonGroup className='me-2'>
          <Button color='warning'>5</Button>
          <Button color='warning'>6</Button>
          <Button color='warning'>7</Button>
        </ButtonGroup>
        <ButtonGroup>
          <Button color='info'>8</Button>
        </ButtonGroup>
      </ButtonToolbar>
    );
  }
};

export const DimensioniDiverse: Story = {
  render: () => {
    return (
      <>
        <ButtonGroup className='my-2' size='lg'>
          <Button color='primary' outline>
            Left
          </Button>
          <Button color='primary' outline>
            Middle
          </Button>
          <Button color='primary' outline>
            Right
          </Button>
        </ButtonGroup>
        <br />
        <ButtonGroup className='my-2'>
          <Button color='primary' outline>
            Left
          </Button>
          <Button color='primary' outline>
            Middle
          </Button>
          <Button color='primary' outline>
            Right
          </Button>
        </ButtonGroup>
        <br />
        <ButtonGroup className='my-2' size='sm'>
          <Button color='primary' outline>
            Left
          </Button>
          <Button color='primary' outline>
            Middle
          </Button>
          <Button color='primary' outline>
            Right
          </Button>
        </ButtonGroup>
      </>
    );
  }
};

export const Annidamento: Story = {
  render: () => {
    return (
      <ButtonGroup className='my-2'>
        <Button color='primary'>Left</Button>
        <Button color='primary'>Middle</Button>
        <ButtonGroup>
          <Dropdown className='me-3'>
            <DropdownToggle caret color='primary'>
              Apri dropdown
            </DropdownToggle>
            <DropdownMenu>
              <LinkList>
                <LinkListItem inDropdown>Azione 1</LinkListItem>
                <LinkListItem inDropdown>Azione 2</LinkListItem>
                <LinkListItem inDropdown>Azione 3</LinkListItem>
              </LinkList>
            </DropdownMenu>
          </Dropdown>
        </ButtonGroup>
      </ButtonGroup>
    );
  },
  parameters: {
    docs: {
      story: {
        height: '225px'
      }
    }
  }
};

export const Verticale: Story = {
  render: () => {
    return (
      <ButtonGroup vertical>
        <Button color='danger'>Button</Button>
        <Button color='warning'>Button</Button>
        <Button color='success'>Button</Button>
      </ButtonGroup>
    );
  }
};
