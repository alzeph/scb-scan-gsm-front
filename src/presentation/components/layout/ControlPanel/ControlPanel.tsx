//import styles from './control-panel.module.css';

import { useDrawerManager } from "@hooks/useDrawer";
import { Sidebar } from "../Sidebar/Sidebar";
import { ActionIcon, Flex, Indicator, LoadingOverlay, Stack } from "@mantine/core";
import { IconBold, IconDatabase, IconGridDots, IconList, IconMedal2, IconRecycle, IconRuler2, IconSatellite, IconSquareChevronRightFilled, IconStars, IconTopologyBus, IconTopologyStar, IconVectorSpline } from "@tabler/icons-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePopulateCSVData } from "@hooks/usePopulateCSVData";
import type { CSVLine } from "@infrastructure/api";
import { extractCSVLines } from "@domain/utils";
import { average } from "@domain/utils/statistics";
import { useDispatch, useSelector } from "react-redux";
import { toggleFlightPlan } from "@store/mapSlice";
import type { RootState } from "@store/store";
import { useWindows } from "@hooks/usePlatform";

export interface ControlPanelProps { }

export const ControlPanel = ({ }: ControlPanelProps) => {
  const { openDrawer, isOpen } = useDrawerManager()
  const windows = useWindows()
  const sidebarRef = useRef<HTMLDivElement>(undefined)
  const dispatch = useDispatch()
  const populateData = usePopulateCSVData();
  const [csvLines, setCsvLines] = useState<CSVLine[] | undefined>(extractCSVLines(populateData.data));
  const mapsState = useSelector((state: RootState) => state.maps)

  const handleShowFlightPlan = useCallback(() => {
    dispatch(toggleFlightPlan())
  }, [])

  useEffect(() => {
    setCsvLines(extractCSVLines(populateData.data));
  }, [populateData.data]);

  return (
    <>
      <LoadingOverlay 
      visible={populateData.isLoading}
      overlayProps={{
        blur: 2,
        opacity: 0.4
      }} 
      loaderProps={{
        color: 'primary',
        type: 'bars'
      }}/>
      {/* <SecureComponent> */}
      <Flex justify={windows.moreThan.windowTablet ?"space-between": 'space-around'} p="md">
        <Stack>
          <ActionIcon
            color="white"
            onClick={() => openDrawer({ id: Sidebar.id })}>
            {isOpen(Sidebar.id) ? (
              <></>
              // <IconSquareChevronLeftFilled />
            ) : (
              <IconSquareChevronRightFilled />
            )}
          </ActionIcon>
        </Stack>

        <Flex gap="sm" 
        direction={windows.moreThan.windowTablet ? "column" : "row"}>
          <ActionIcon
            color="white">
            <IconList />
          </ActionIcon>

          <ActionIcon
            color="white">
            <IconRuler2 />
          </ActionIcon>

          <ActionIcon
            color="white">
            <IconMedal2 />
          </ActionIcon>

          <ActionIcon
            color="white">
            <IconDatabase />
          </ActionIcon>

          <ActionIcon
            color="white">
            <IconGridDots />
          </ActionIcon>

          <ActionIcon
            color="white">
            <IconBold />
          </ActionIcon>

          <ActionIcon
            color="white">
            <IconStars />
          </ActionIcon>

          <ActionIcon
            onClick={handleShowFlightPlan}
            c={mapsState.showFlightPlan ? 'primary' : 'white'}
            translate="yes"
            variant={mapsState.showFlightPlan ? 'filled' : 'transparent'}
            bg={mapsState.showFlightPlan ? 'white' : 'transparent'}
          >
            <IconVectorSpline />
          </ActionIcon>

          <ActionIcon
            c='white'
          >
            <IconTopologyStar />
          </ActionIcon>

          <ActionIcon
            color="white">
            <IconTopologyBus />
          </ActionIcon>

          <Indicator
            inline
            size={16}
            offset={7}
            position="top-end"
            color="red"
            label={average(csvLines?.flatMap(f => f.gps_fix) as number[] ?? [0, 0])}
            pt="5">
            <ActionIcon
              color="white">
              <IconSatellite />
            </ActionIcon>
          </Indicator>

          <ActionIcon
            color="white">
            <IconRecycle />
          </ActionIcon>

        </Flex>

      </Flex>
      <Sidebar ref={sidebarRef} />
      {/* </SecureComponent> */}
    </>
  );
};
