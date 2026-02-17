import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { Loader, MantineProvider } from '@mantine/core'
import { theme } from './theme/theme-global.ts'
import { DrawerManagerProvider, PlatformProvider, AuthProvider } from './presentation/components/provider/index.ts'
import { Notifications } from '@mantine/notifications'
import { DatesProvider } from "@mantine/dates";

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
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Provider as ReduxProvider } from "react-redux";
import { PersistGate as ReduxPersistGate } from "redux-persist/integration/react";

import { persistor, store } from "./store/store.ts";

const queryClient = new QueryClient();


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MantineProvider theme={theme}>
      <ReduxProvider store={store}>
        <ReduxPersistGate persistor={persistor} loading={<Loader />}>
          <DrawerManagerProvider>
            <PlatformProvider>
              <DatesProvider settings={{ locale: "fr" }}>
                <QueryClientProvider client={queryClient}>
                  <AuthProvider>
                    <Notifications position="top-right" />
                    <App />
                  </AuthProvider>
                </QueryClientProvider>
              </DatesProvider>
            </PlatformProvider>
          </DrawerManagerProvider>
        </ReduxPersistGate>
      </ReduxProvider>
    </MantineProvider>
  </StrictMode>,
)
