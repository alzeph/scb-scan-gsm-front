import type { Meta, StoryObj } from '@storybook/react';
import { SecureComponent } from './SecureComponent';

const meta: Meta<typeof SecureComponent> = {
  title: 'presentation/components/common/SecureComponent',
  component: SecureComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SecureComponent>;

export const Default: Story = {
  args: {},
};
