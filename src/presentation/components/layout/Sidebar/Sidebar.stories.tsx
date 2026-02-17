import type { Meta, StoryObj } from '@storybook/react';
import { Sidebar } from './Sidebar';
import { useDrawerManager } from '@hooks/useDrawer';
import { ActionIcon } from '@mantine/core';
import { IconSquareChevronRightFilled } from '@tabler/icons-react';

const meta: Meta<typeof Sidebar> = {
  title: 'presentation/components/layout/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Sidebar>;

const Wrapper = () => {
  const { openDrawer } = useDrawerManager()
  return (
    <div>
      <ActionIcon
        onClick={() => openDrawer({ id: Sidebar.id })}>
        <IconSquareChevronRightFilled />
      </ActionIcon>
      <Sidebar />
    </div>
  );
}

export const Default: Story = {
  render: () => <Wrapper />,
  args: {},
};
