import 'maplibre-gl/dist/maplibre-gl.css';

import { Layer, Map, Source } from '@vis.gl/react-maplibre';
import { ControlPanel } from './presentation/components/layout';
import { LoginForm } from './presentation';
import { useAuth } from '@hooks/useAuth';
import { useDrawerManager } from '@hooks/useDrawer';
import { useEffect, useMemo } from 'react';
import { usePopulateCSVData } from '@hooks/usePopulateCSVData';
import { useAsyncTask } from '@hooks/useAsync';
import { createGeoJSON } from '@domain/utils';


function App() {
  const { isAuthenticated } = useAuth();
  const { openDrawer, closeDrawer, isOpen } = useDrawerManager();
  const populateData = usePopulateCSVData();

  const geojsonData = useMemo(() => {
    return createGeoJSON({ data: populateData.data, properties: ['rsrp_dbm'], geometry: { type: 'Point', coordinates: ['lon', 'lat', 'alt'] } })
  }, [populateData.data])

  const flightPlanGeoJSON = useMemo(() => {
    return createGeoJSON({ data: populateData.data, properties: [], geometry: { type: 'LineString', coordinates: ['lon', 'lat', 'alt'] } })
  }, [populateData.data])

  useAsyncTask(async () => {
    await populateData.refetch()
  }, [])

  useEffect(() => {
    if (!isAuthenticated) {
      openDrawer({ id: LoginForm.id });
    } else {
      if (isOpen(LoginForm.id)) {
        closeDrawer(LoginForm.id)
      }
    }
  }, [isAuthenticated]);



  return (
    <Map
      initialViewState={{
        longitude: -100,
        latitude: 40,
        zoom: 1,
        // pitch: 0,     
        // bearing: 0
      }}
      style={{
        padding: 0,
        margin: 0,
        height: '100vh',
        width: '100vw'
      }}
      mapStyle="https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json"
    >
      <Source id="heatmap-data" type="geojson" data={geojsonData as any}>
        <Layer
          id="heatmap-layer"
          type="heatmap"
          paint={{
            // Intensité selon rsrp
            'heatmap-weight': [
              'interpolate',
              ['linear'],
              ['get', 'rsrp'],
              -200, 0,
              -0, 1
            ],
            'heatmap-intensity': 1,
            'heatmap-color': [
              'interpolate',
              ['linear'],
              ['heatmap-density'],
              0, 'rgba(251, 252, 253, 0)',
              0.2, 'rgb(103,169,207)',
              0.4, 'rgb(209,229,240)',
              0.6, 'rgb(253,219,199)',
              0.8, 'rgb(239,138,98)',
              1, 'rgb(24, 178, 65)'
            ],
            'heatmap-radius': 20,
            'heatmap-opacity': 0.3
          }}
        />
      </Source>
      <Source
        id="flight-plan"
        type="geojson"
        data={flightPlanGeoJSON as any}
      >
        <Layer
          id="flight-plan-line"
          type="line"
          layout={{
            "line-join": "round",
            "line-cap": "round",
          }}
          paint={{
            "line-color": "#00e5ff",
            "line-width": 3,
            "line-opacity": 0.9,
          }}
        />
      </Source>

      <ControlPanel />
      <LoginForm />
    </Map>
  );
}

export default App
