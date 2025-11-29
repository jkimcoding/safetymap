// src/accidentFetcher.js

export async function fetchAccidents(bounds) {
    if (!bounds) return [];

    try {
        const baseUrl = 'https://data.cityofnewyork.us/resource/h9gi-nx95.json';
        const limit = 1000; // You can increase this if needed
        const url = `${baseUrl}?$limit=${limit}`;

        const response = await fetch(url);
        const rawData = await response.json();

        return rawData.filter((accident) => {
            const lat = parseFloat(accident.latitude);
            const lon = parseFloat(accident.longitude);
            const crashDate = accident.crash_date;

            return (
                lat &&
                lon &&
                lat >= bounds.south &&
                lat <= bounds.north &&
                lon >= bounds.west &&
                lon <= bounds.east
            );
        }).map((accident) => ({
            type: 'accident',
            lat: parseFloat(accident.latitude),
            lon: parseFloat(accident.longitude),
            description: `Crash on ${accident.street_name || 'unknown street'} (${accident.crash_date?.slice(0, 10)})`,
        }));
    } catch (error) {
        console.error('Error fetching accidents:', error);
        return [];
    }
}
