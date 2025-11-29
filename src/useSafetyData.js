// src/hooks/useSafetyData.js

import { useEffect, useState } from 'react';
import { fetchOSMConstruction } from './osmConstructionFetcher';

// Add padding around bounds to capture edge markers
function padBounds(bounds, padding = 0.02) {
    return {
        north: bounds.north + padding,
        south: bounds.south - padding,
        east: bounds.east + padding,
        west: bounds.west - padding,
    };
}

export default function useSafetyData(bounds, zoom = 15) {
    const [data, setData] = useState([]);

    useEffect(() => {
        if (!bounds) return;

        const paddedBounds = padBounds(bounds);
        const delay = zoom >= 15 ? 200 : 500;

        let cancelled = false; // ⛑ cancel guard

        const timeout = setTimeout(async () => {
            try {
                const markers = await fetchOSMConstruction(paddedBounds);
                if (!cancelled) {
                    console.log(`Fetched ${markers.length} markers for padded bounds`, paddedBounds);
                    setData(markers); // ✅ update only when data is ready
                }
            } catch (error) {
                console.error('Error fetching construction data:', error);
            }
        }, delay);

        return () => {
            cancelled = true; // ✅ prevent update if bounds change mid-fetch
            clearTimeout(timeout);
        };
    }, [bounds, zoom]);

    return data;
}
