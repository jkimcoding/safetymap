// App.jsx
import React from 'react';

export default function App() {
    return (
        <div style={styles.container}>
            <div style={styles.mapSection}>
                {/* Your map component will go here */}
                <div style={styles.mapPlaceholder}>🗺️ Map Area</div>
            </div>

            <div style={styles.inputSection}>
                <label htmlFor="zip" style={styles.label}>Enter ZIP Code:</label>
                <input
                    type="text"
                    id="zip"
                    name="zip"
                    placeholder="e.g. 07670"
                    style={styles.input}
                />
            </div>
        </div>
    );
}

const styles = {
    container: {
        height: '100vh', // Full screen height
        display: 'flex',
        flexDirection: 'column',
    },
    mapSection: {
        flex: 7, // 70%
        backgroundColor: '#e0e0ff',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    mapPlaceholder: {
        fontSize: '1.5rem',
        color: '#555',
    },
    inputSection: {
        flex: 3, // 30%
        padding: '1rem',
        backgroundColor: '#f7f7f7',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
    },
    label: {
        marginBottom: '0.5rem',
        fontWeight: 'bold',
    },
    input: {
        padding: '0.5rem',
        width: '80%',
        border: '1px solid #ccc',
        borderRadius: '4px',
    },
};
