import { useEffect, useState } from 'react';
import { fetchAccidents } from './accidentFetcher';

export default function useAccidentData(bounds) {
    const [data, setData] = useState([]);

    useEffect(() => {
        if (!bounds) return;

        const timeout = setTimeout(async () => {
            const accidents = await fetchAccidents(bounds);
            setData(accidents);
        }, 1000);

        return () => clearTimeout(timeout);
    }, [bounds]);

    return data;
}
