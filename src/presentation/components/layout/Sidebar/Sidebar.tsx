//import styles from './sidebar.module.css';

import { Button, Group, NavLink, Stack, ThemeIcon, Title } from "@mantine/core";
import { DrawerFlow, type DrawerFlowProps } from "../../common/DrawerFlow/DrawerFlow";
import { IconArrowUpRhombus, IconBoltFilled, IconBuildingBroadcastTower, IconBuildingSkyscraper, IconDeviceMobile, IconDoorExit, IconPinned, IconRouter, IconTopologyFullHierarchy } from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import { LoadCSVFileForm } from "../../form";
import { useAuth } from "@hooks/useAuth";
export interface SidebarProps extends Omit<DrawerFlowProps, 'id'> { }


const sidebarId = "sidebarId"
export const Sidebar = ({ ...props }: SidebarProps) => {
  // const theme = useMantineTheme();
  const { logout } = useAuth()
  const [openedModalFile, { open: openModalFile, close: closeModalFile }] = useDisclosure(false);

  return (
    <>
      <DrawerFlow
        title={<Group flex={2}>
          <ThemeIcon bg='primary.7' c='white' radius={100}>
            <IconBoltFilled />
          </ThemeIcon>
          <Title order={6} c="primary">Prediction</Title>
        </Group>}
        withOverlay={false}
        id={sidebarId}
        position="left"
        offset={30}
        size="xs"
        overlayProps={undefined}
        styles={{
          // content: { backgroundColor: theme.colors.primary[7], border: 'none' },
          body: {
            paddingBlock: 10,
            paddingInline: 10,
            // backgroundColor: theme.colors.primary[7],
            // flexGrow: 1,
            // border: 'none'
          }
        }}
        {...props}
      >
        <Stack justify="space-between" style={{height: '100%'}}>
          <Stack flex={1} p={0} pt="md" gap="xs">
            <NavLink
              label="Site/Tx"
              fw='bold'
              leftSection={<IconPinned size={16} stroke={3} />}
              childrenOffset={28}
            >
            </NavLink>

            <NavLink
              label="Signal"
              fw='bold'
              leftSection={<IconRouter size={16} stroke={3} />}
              childrenOffset={28}
            >
            </NavLink>

            <NavLink
              label="Feeder"
              fw='bold'
              leftSection={<IconArrowUpRhombus size={16} stroke={3} />}
              childrenOffset={28}
            >

            </NavLink>

            <NavLink
              label="Antenne"
              fw='bold'
              leftSection={<IconBuildingBroadcastTower size={16} stroke={3} />}
              childrenOffset={28}
            >
            </NavLink>

            <NavLink
              label="Mobile/Rx"
              fw='bold'
              leftSection={<IconDeviceMobile size={16} stroke={3} />}
              childrenOffset={28}
            >
            </NavLink>

            <NavLink
              label="Model"
              fw='bold'
              leftSection={<IconTopologyFullHierarchy size={16} stroke={3} />}
              childrenOffset={28}
            >
            </NavLink>

            <NavLink
              label="Environnement"
              fw='bold'
              leftSection={<IconBuildingSkyscraper size={16} stroke={3} />}
              childrenOffset={28}
            >
            </NavLink>

            <NavLink
              onClick={logout}
              label="Output"
              fw='bold'
              leftSection={<IconDoorExit size={16} stroke={3} />}
              childrenOffset={28}
            >
            </NavLink>
            
          </Stack>
          <Stack mt={"auto"}>
            <Button onClick={openModalFile}>Chargez un nouveau fichier</Button>
          </Stack>
        </Stack>
      </DrawerFlow>

      <LoadCSVFileForm openedModalFile={openedModalFile} closeModalFile={closeModalFile} />
    </>
  );
};

Sidebar.id = sidebarId
