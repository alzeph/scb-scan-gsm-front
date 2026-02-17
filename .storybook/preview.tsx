import type { Preview } from '@storybook/react-vite'
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { DatesProvider } from "@mantine/dates";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { DrawerManagerProvider } from "../src/presentation/components/provider/DrawerManagerProvider/DrawerManagerProvider";
import { PlatformProvider } from "../src/presentation/components/provider/PlatformProvider/PlatformProvider";
import { AuthProvider } from "../src/presentation/components/provider/AuthProvider/AuthProvider";
import { theme } from "../src/theme/theme-global";

// import '@fontsource/poppins/index.css'
// import '@fontsource/inter/index.css'
import "@mantine/core/styles.css";
import "@mantine/charts/styles.css";
import "@mantine/dates/styles.css";
import '@mantine/carousel/styles.css'
import "@mantine/dropzone/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/nprogress/styles.css"
import "@mantine/tiptap/styles.css";
const queryClient = new QueryClient();

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
  decorators: [
    (Story) => {
      return (
        <MantineProvider theme={theme}>
          <DrawerManagerProvider>
            <PlatformProvider>
              <DatesProvider settings={{ locale: "fr" }}>
                <QueryClientProvider client={queryClient}>
                  <AuthProvider>
                    <Notifications position="top-right" />
                    <Story />
                  </AuthProvider>
                </QueryClientProvider>
              </DatesProvider>
            </PlatformProvider>
          </DrawerManagerProvider>
        </MantineProvider >
      );
    },
  ],
};

export default preview;