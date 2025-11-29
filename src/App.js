import React, { useState } from 'react';
import './App.css';
import MapView from './MapView';

function App() {
    const [zip, setZip] = useState('07670'); // default to Tenafly
    const [location, setLocation] = useState(null);

    const handleSearch = async () => {
        if (!zip) return;

        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?postalcode=${zip}&country=USA&format=json`
            );
            const data = await response.json();

            if (data.length > 0) {
                const { lat, lon, display_name } = data[0];
                setLocation({
                    lat: parseFloat(lat),
                    lon: parseFloat(lon),
                    name: display_name,
                });
            } else {
                alert('No location found for that ZIP code.');
            }
        } catch (error) {
            console.error('Error fetching location:', error);
        }
    };

    return (
        <div style={styles.container}>
            {/* Map Section */}
            <div style={styles.mapSection}>
                <MapView location={location} zip={zip} />
            </div>

            {/* Zip Code Input Section */}
            <div style={styles.inputSection}>
                <label htmlFor="zip" style={styles.label}>
                    Enter ZIP Code:
                </label>
                <input
                    type="text"
                    id="zip"
                    name="zip"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    placeholder="e.g. 12345"
                    style={styles.input}
                />
                <button onClick={handleSearch} style={styles.button}>
                    Go
                </button>
            </div>
        </div>
    );
}

const styles = {
    container: {
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'sans-serif',
    },
    mapSection: {
        flex: 7,
        backgroundColor: '#d0e6ff',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    inputSection: {
        flex: 3,
        backgroundColor: '#f5f5f5',
        padding: '1rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
    },
    label: {
        fontWeight: 'bold',
        marginBottom: '0.5rem',
    },
    input: {
        padding: '0.5rem',
        width: '80%',
        borderRadius: '5px',
        border: '1px solid #ccc',
        marginBottom: '0.5rem',
    },
    button: {
        padding: '0.5rem 1rem',
        borderRadius: '5px',
        border: 'none',
        backgroundColor: '#007bff',
        color: 'white',
        cursor: 'pointer',
    },
};

export default App;
