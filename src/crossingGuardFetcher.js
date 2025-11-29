export async function fetchCrossingGuards(bounds) {
    if (!bounds) return [];

    try {
        const url = 'https://opendata.arcgis.com/datasets/95a4de099db44d3db171b75db0079eb8_3.geojson';
        const res = await fetch(url);
        const geojson = await res.json();

        return geojson.features
            .filter((f) => f.geometry && f.geometry.coordinates) // ✅ skip null geometry
            .map((f) => ({
                lat: f.geometry.coordinates[1],
                lon: f.geometry.coordinates[0],
                description: f.properties.TOOLTIP || 'Crossing Guard',
            }))
            .filter((guard) =>
                guard.lat >= bounds.south &&
                guard.lat <= bounds.north &&
                guard.lon >= bounds.west &&
                guard.lon <= bounds.east
            );
    } catch (error) {
        console.error('Error fetching crossing guards:', error);
        return [];
    }
}
