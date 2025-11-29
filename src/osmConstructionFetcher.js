// src/osmConstructionFetcher.js

const cache = new Map();

export async function fetchOSMConstruction(bounds) {
    if (!bounds) return [];

    const key = JSON.stringify(bounds); // You can hash this later if needed

    if (cache.has(key)) {
        console.log('Construction data loaded from cache 🧠');
        return cache.get(key);
    }

    try {
        const bbox = `${bounds.south},${bounds.west},${bounds.north},${bounds.east}`;
        const query = `
      [out:json][timeout:25];
      (
        node["highway"="construction"](${bbox});
        way["highway"="construction"](${bbox});
      );
      out center;
    `;
        const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`;
        const res = await fetch(url);
        const json = await res.json();

        const data = json.elements
            .map((el) => {
                const lat = el.lat || el.center?.lat;
                const lon = el.lon || el.center?.lon;
                return lat && lon ? { lat, lon, type: 'construction', description: 'Road work area' } : null;
            })
            .filter(Boolean);

        cache.set(key, data);
        return data;
    } catch (error) {
        console.error('Error fetching construction zones:', error);
        return [];
    }
}
