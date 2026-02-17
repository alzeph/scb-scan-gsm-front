//import styles from './drawer-flow.module.css';

import {
  ActionIcon,
  Container,
  Drawer,
  Group,
  LoadingOverlay,
  rgba,
  ScrollArea,
  Text,
  useMantineTheme,
  type ContainerProps,
  type DrawerProps,
  type ScrollAreaAutosizeProps,
} from "@mantine/core";
import { useDrawerManager } from "@hooks/useDrawer";
import { IconArrowLeft } from "@tabler/icons-react";
import type React from "react";
import { useMemo } from "react";

export interface DrawerFlowProps
  extends Omit<
    DrawerProps,
    | "opened"
    | "onClose"
    | "m"
    | "ml"
    | "mr"
    | "mt"
    | "mb"
    | "pt"
    | "p"
    | "pb"
    | "pl"
    | "pr"
  > {
  id: string;
  containerProps?: ScrollAreaAutosizeProps;
  footerSection?: React.ReactNode;
  footerProps?: ContainerProps;
  isLoading?: boolean;
  onClose?: () => void;
  onReturn?: () => void;
  ref?: React.RefObject<HTMLDivElement | undefined>
}

export const DrawerFlow = ({
  children,
  id,
  styles,
  title,
  radius = "lg",
  containerProps,
  footerSection,
  footerProps,
  isLoading = false,
  offset = 8,
  size,
  ref = undefined,
  position = "bottom",
  transitionProps = {
    transition: "pop",
    duration: 250,
    timingFunction: "ease-in-out",
  },
  onReturn,
  onClose,
  ...rest
}: DrawerFlowProps) => {
  const { isOpen, closeDrawer } = useDrawerManager();
  const theme = useMantineTheme();

  const titleTraited = useMemo(() => {
    if (typeof title === "string") {
      return <Text c="primary">{title}</Text>;
    }
    return title;
  }, [title]);

  return (
    <Drawer
      ref={ref as React.RefObject<HTMLDivElement> | undefined}
      size={size}
      offset={offset}
      title={
        onReturn ? (
          <Group>
            <ActionIcon onClick={onReturn}>
              <IconArrowLeft />
            </ActionIcon>
            {titleTraited}
          </Group>
        ) : (
          titleTraited
        )
      }
      opened={isOpen(id)}
      onClose={() => {
        closeDrawer(id);
        onClose?.();
      }}
      position={position}
      radius={offset === 0 && size === "100%" ? 0 : radius}
      overlayProps={{
        backgroundOpacity: 0.5,
        blur: 5,
        bg: rgba(theme.colors.secondary[5], 0.3),
      }}
      transitionProps={transitionProps}
      styles={{
        root: {
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        },
        content: {
          display: "flex",
          flexDirection: "column",
          borderRadius: radius,
        },
        body: {
          padding: 0,
          overflow: "hidden",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "start",
        },
        header: {
          alignItems: typeof title === "string" ? "center" : "start",
        },

        ...styles,
      }}
      {...rest}
    >
      <LoadingOverlay
        visible={isLoading}
        zIndex={100000}
        overlayProps={{
          backgroundOpacity: 0.5,
          blur: 5,
          bg: rgba(theme.colors.secondary[5], 0.3),
        }}
      />

      <ScrollArea.Autosize
        scrollbarSize={0}
        scrollbars="y"
        style={{
          paddingInline: theme.spacing.sm,
          // paddingBlock: theme.spacing.xl,
          height: "100%",
          overflow: "auto",
        }}
        {...containerProps}
      >
        {children}
      </ScrollArea.Autosize>
      {footerSection && (
        <Container
          m={0}
          p="sm"
          style={{
            width: "100%",
            boxShadow: "0 -1px 20px rgba(120, 119, 119, 0.3)",
            borderRadius: 0,
            zIndex: 1000,
          }}
          {...footerProps}
        >
          {footerSection}
        </Container>
      )}
    </Drawer>
  );
};
