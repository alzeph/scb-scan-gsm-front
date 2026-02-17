//import styles from './secure-component.module.css';

import { useAuth } from "@hooks/useAuth";
import { useDrawerManager } from "@hooks/useDrawer";
import { LoginForm } from "../..";
import { notifications } from "@mantine/notifications";
import { IconX } from "@tabler/icons-react";

export interface SecureComponentProps {
  children: React.ReactNode
}

export const SecureComponent = ({ children }: SecureComponentProps) => {
  const { isAuthenticated } = useAuth();
  const { openDrawer } = useDrawerManager();

  if (!isAuthenticated) {
    // notifications.show({
    //   title: "Connexion",
    //   message: "Veuillez vous connecter",
    //   color: "red",
    //   icon: <IconX size={16} />,
    //   loading: false
    // })
    openDrawer({ id: LoginForm.id });
  }

  return (
    <>
      {isAuthenticated ? children : null}
    </>
  );
};
