// src/MapView.js
import React, { useEffect, useState } from 'react';
import {
    MapContainer,
    TileLayer,
    Marker,
    useMap,
    useMapEvents,
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import useSafetyData from './useSafetyData';
import useAccidentData from './useAccidentData';
import useCrossingGuardData from './useCrossingGuardData'; // 🟢 new hook

function MapUpdater({ location }) {
    const map = useMap();
    useEffect(() => {
        if (location) {
            map.flyTo([location.lat, location.lon], 13);
        }
    }, [location, map]);
    return null;
}

function BoundsTracker({ setBounds }) {
    useMapEvents({
        moveend: (e) => {
            const bounds = e.target.getBounds();
            setBounds({
                north: bounds.getNorth(),
                south: bounds.getSouth(),
                east: bounds.getEast(),
                west: bounds.getWest(),
            });
        },
        zoomend: (e) => {
            const bounds = e.target.getBounds();
            setBounds({
                north: bounds.getNorth(),
                south: bounds.getSouth(),
                east: bounds.getEast(),
                west: bounds.getWest(),
            });
        },
    });
    return null;
}

const createDotIcon = (color) =>
    L.divIcon({
        html: `<span style="
      background-color: ${color};
      width: 18px;
      height: 18px;
      display: block;
      border-radius: 50%;
      border: 2px solid white;
      box-shadow: 0 0 4px rgba(0,0,0,0.3);
    "></span>`,
        className: '',
        iconSize: [18, 18],
        iconAnchor: [9, 9],
    });

const icons = {
    accident: createDotIcon('red'),
    construction: createDotIcon('yellow'),
    crossing_guard: createDotIcon('green'),
    zip_location: createDotIcon('#007bff'),
};

function MapView({ location }) {
    const defaultCenter = [40.9257, -73.9626];
    const [bounds, setBounds] = useState(null);
    const safetyData = useSafetyData(bounds);
    const accidentData = useAccidentData(bounds);
    const crossingGuardData = useCrossingGuardData(bounds); // 🟢 new data

    return (
        <div style={{ height: '100%', width: '100%' }}>
            <MapContainer
                center={defaultCenter}
                zoom={13}
                style={{ height: '100%', width: '100%' }}
                preferCanvas={true}
            >
                <TileLayer
                    attribution='&copy; OpenStreetMap contributors'
                    url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
                />

                <BoundsTracker setBounds={setBounds} />

                {/* 🟡 Construction: just dots */}
                {safetyData.map((point, index) => (
                    <Marker
                        key={`construction-${index}`}
                        position={[point.lat, point.lon]}
                        icon={icons.construction}
                        interactive={false}
                    />
                ))}

                {/* 🔴 Accidents: just dots */}
                {accidentData.map((accident, index) => (
                    <Marker
                        key={`accident-${index}`}
                        position={[accident.lat, accident.lon]}
                        icon={icons.accident}
                        interactive={false}
                    />
                ))}

                {/* 🟢 Crossing Guards: just dots */}
                {crossingGuardData.map((guard, index) => (
                    <Marker
                        key={`guard-${index}`}
                        position={[guard.lat, guard.lon]}
                        icon={icons.crossing_guard}
                        interactive={false}
                    />
                ))}

                {/* 🔵 ZIP location: just dot */}
                {location && (
                    <Marker
                        position={[location.lat, location.lon]}
                        icon={icons.zip_location}
                        interactive={false}
                    />
                )}

                <MapUpdater location={location} />
            </MapContainer>
        </div>
    );
}

export default MapView;
