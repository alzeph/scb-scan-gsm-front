import type { Meta, StoryObj } from '@storybook/react';
import { LoadCSVFileForm } from './LoadCSVFileForm';

const meta: Meta<typeof LoadCSVFileForm> = {
  title: 'presentation/components/form/LoadCSVFileForm',
  component: LoadCSVFileForm,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof LoadCSVFileForm>;

export const Default: Story = {
  args: {},
};
