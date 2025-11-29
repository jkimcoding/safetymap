// src/ZipSearch.js
import React, { useState } from 'react';

function ZipSearch({ onLocationFound }) {
    const [zip, setZip] = useState('');

    const handleSearch = async () => {
        const response = await fetch(
            `https://nominatim.openstreetmap.org/search?postalcode=${zip}&country=USA&format=json`
        );
        const data = await response.json();
        if (data.length > 0) {
            const { lat, lon, display_name } = data[0];
            onLocationFound({ lat: parseFloat(lat), lon: parseFloat(lon), name: display_name });
        } else {
            alert('Location not found!');
        }
    };

    return (
        <div>
            <input
                type="text"
                value={zip}
                onChange={(e) => setZip(e.target.value)}
                placeholder="Enter ZIP code"
            />
            <button onClick={handleSearch}>Go</button>
        </div>
    );
}

export default ZipSearch;
