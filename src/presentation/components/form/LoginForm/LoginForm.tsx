//import styles from './login-form.module.css';

import { useWindows } from "@hooks/usePlatform";
import { DrawerFlow } from "../../common";
import React, { useCallback } from "react";
import { Button, Flex, Stack, TextInput } from "@mantine/core";
import { IconAt, IconPassword, IconUser } from "@tabler/icons-react";
import { useAuth } from "@hooks/useAuth";
import { notifications } from "@mantine/notifications";
import { useDrawerManager } from "@hooks/useDrawer";
import { usePopulateCSVData } from "@hooks/usePopulateCSVData";

export interface LoginFormProps { }

const loginFormID = "login-form-id";
export const LoginForm = ({ }: LoginFormProps) => {
  const windows = useWindows();
  const { login } = useAuth()
  const { closeDrawer } = useDrawerManager();
  const populateData = usePopulateCSVData();

  const [email, setEmail] = React.useState<string>("");
  const [password, setPassword] = React.useState<string>("");

  const handleLogin = useCallback(async() => {
    try {
      await login({ email, password })

      notifications.show({
        title: "Connexion",
        message: "Connexion réussie",
        color: "green",
        icon: <IconUser size={16} />,
        loading: false
      })
      closeDrawer(loginFormID)
      await populateData.refetch()
    } catch (error) {
      notifications.show({
        title: "Connexion",
        message: "Connexion echouée",
        color: "red",
        icon: <IconUser size={16} />,
        loading: false
      })
    }

  }, [email, password])



  return (
    <>
      <DrawerFlow
        title="Connexion"
        withCloseButton={false}
        closeOnClickOutside={false}
        style={{ zIndex: 10000 }}
        id={loginFormID}
        position={windows.lessThan.windowTablet ? "right" : "bottom"}
        size={windows.lessThan.windowTablet ? "lg" : "md"}
        styles={windows.lessThan.windowTablet ? {
          content: {
            height: "50vh",
            justifyContent: "end"
          },
          body: {
            height: 'auto'
          }
        } : {}}
      >
        <Flex>
          <Stack flex={1}>
            <TextInput
              leftSection={<IconAt size={16} />}
              placeholder="Email"
              value={email}
              onChange={(event) => setEmail(event.currentTarget.value)}
            />
            <TextInput
              leftSection={<IconPassword size={16} />}
              placeholder="Password"
              value={password}
              onChange={(event) => setPassword(event.currentTarget.value)}
            />
            <div>
              <Button onClick={handleLogin}>Se connecter</Button>
            </div>
          </Stack>
        </Flex>

      </DrawerFlow>
    </>
  );
};

LoginForm.id = loginFormID
