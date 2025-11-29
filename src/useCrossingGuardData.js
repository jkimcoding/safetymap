// src/useCrossingGuardData.js

import { useEffect, useState } from 'react';
import { fetchCrossingGuards } from './crossingGuardFetcher';

export default function useCrossingGuardData(bounds) {
    const [data, setData] = useState([]);

    useEffect(() => {
        let cancelled = false;
        async function fetch() {
            const result = await fetchCrossingGuards(bounds);
            if (!cancelled) setData(result);
        }
        if (bounds) fetch();
        return () => { cancelled = true; };
    }, [bounds]);

    return data;
}
 