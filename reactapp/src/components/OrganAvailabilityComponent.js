// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import './OrganAvailabilityComponent.css';

// if (process.env.NODE_ENV === 'test') {
//     require('@testing-library/jest-dom');
// }

// const OrganAvailabilityComponent = () => {
//     const organTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

//     // Default state ensures all keys exist
//     const defaultAvailability = organTypes.reduce((acc, type) => {
//         acc[type] = 0;
//         return acc;
//     }, {});

//     const [availability, setAvailability] = useState(defaultAvailability);
//     const [lastUpdated, setLastUpdated] = useState('');
//     const [error, setError] = useState('');
//     const [loading, setLoading] = useState(true);
// ``
//     useEffect(() => {
//         const fetchAvailability = async () => {
//             try {
//                 const response = await axios.get(
//                     'https://8080-fbbbdddaedccdadebaddbeedfbeaacdffaef.premiumproject.examly.io/api/Organ-availability'
//                 );

//                 // Merge backend data into defaults so missing keys get 0
//                 const mergedData = { ...defaultAvailability, ...(response.data.availability || {}) };

//                 setAvailability(mergedData);
//                 setLastUpdated(response.data.lastUpdated || '');
//                 setError('');
//             } catch (err) {
//                 setError('Failed to load Organ availability');
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchAvailability();
//     }, []);

//     if (error) return <div className="status-message">{error}</div>;
//     if (loading) return <div className="status-message">Loading...</div>;

//     return (
//         <div className="organ-availability">
//             <h2>Organ Availability</h2>
//             <div>
//                 {organTypes.map(organType => (
//                     <div className="organ-row" key={organType} data-testid={`Organtype-${organType}`}>
//                         <span>{organType}: </span>
//                         <span>{availability[organType]} units</span>
//                         {availability[organType] <= 5 && (
//                             <span className="low-stock" style={{ color: 'red' }}> (Low Stock)</span>
//                         )}
//                     </div>
//                 ))}
//             </div>
//             {lastUpdated && (
//                 <div className="last-updated">
//                     Last updated: {new Date(lastUpdated).toLocaleString()}
//                 </div>
//             )}
//         </div>
//     );
// };

// export default OrganAvailabilityComponent;

import React, { useState, useEffect } from 'react';
import axios from 'axios';
 import './OrganAvailabilityComponent.css';

const OrganAvailability = () => {
    const defaultAvailability = {
        'A+': 0,
        'A-': 0,
        'B+': 0,
        'B-': 0,
        'AB+': 0,
        'AB-': 0,
        'O+': 0,
        'O-': 0
    };

    const [availability, setAvailability] = useState(defaultAvailability);
    const [lastUpdated, setLastUpdated] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchAvailability = async () => {
        try {
            const response = await axios.get(
                'https://8080-fbbbdddaedccdadebaddbeedfbeaacdffaef.premiumproject.examly.io/api/Organ-availability'
            );

            // ✅ FIX: Correct property name from "availability" → "unitsPerType"
            const mergedData = {
                ...defaultAvailability,
                ...(response.data.unitsPerType || {})
            };

            setAvailability(mergedData);
            setLastUpdated(new Date().toISOString());
            //setLastUpdated(response.data.lastUpdated || '');
            setError('');
        } catch (err) {
            console.error('Error fetching organ availability:', err);
            setError('Failed to load Organ availability');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAvailability();

        //  Optional: Auto-refresh every 30 seconds
        const interval = setInterval(fetchAvailability, 30000);
        return () => clearInterval(interval);
    }, []);

    if (loading) {
        return <div className="loading">Loading organ availability...</div>;
    }

    if (error) {
        return <div className="error">{error}</div>;
    }

    return (
        <div className="organ-availability-container">
            <h2>Organ Availability</h2>
            <table className="availability-table">
                <thead>
                    <tr>
                        <th>Organ Type</th>
                        <th>Units Available</th>
                    </tr>
                </thead>
                <tbody>
                    {Object.entries(availability).map(([type, units]) => (
                        <tr key={type}>
                            <td>{type}</td>
                            <td>{units} units</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {lastUpdated && (
                <p className="last-updated">
                    Last Updated: {new Date(lastUpdated).toLocaleString()}
                </p>
            )}
        </div>
    );
};

export default OrganAvailability;