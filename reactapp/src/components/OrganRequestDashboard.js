
import React, { useState, useEffect } from 'react';

import axios from 'axios';

import './OrganRequestDashboard.css';

import './OrganRequestForm.css';



if (process.env.NODE_ENV === 'test') {

    require('@testing-library/jest-dom');

}



const OrganRequestDashboard = () => {

    const [requests, setRequests] = useState([]);

    const [filteredRequests, setFilteredRequests] = useState([]);

    const [organTypeFilter, setOrganTypeFilter] = useState('');

    const [statusFilter, setStatusFilter] = useState('');

    const [sortBy, setSortBy] = useState('');

    const [availability, setAvailability] = useState({});

    const [loadingRequests, setLoadingRequests] = useState(true);

    const [loadingAvailability, setLoadingAvailability] = useState(true);

    const [errorRequests, setErrorRequests] = useState('');

    const [errorAvailability, setErrorAvailability] = useState('');



    // Form data state

    const [formData, setFormData] = useState({

        hospitalName: '',

        organType: '',

        unitsRequired: 1,

        urgency: '',

        patientName: '',

        contactPerson: '',

        contactNumber: '',

        requestDate: '',

        status: 'PENDING'

    });

    const [message, setMessage] = useState('');



    // Fetch organ requests

    const fetchRequests = async () => {

        try {

            const response = await axios.get(

                'https://8080-fbbbdddaedccdadebaddbeedfbeaacdffaef.premiumproject.examly.io/api/requests'

            );

            setRequests(response.data);

            setFilteredRequests(response.data);

            setErrorRequests('');

        } catch (err) {

            setErrorRequests('Failed to load requests');

        } finally {

            setLoadingRequests(false);

        }

    };



    useEffect(() => {

        fetchRequests();

    }, []);



    // Fetch organ availability

    useEffect(() => {

        const fetchAvailability = async () => {

            try {

                const response = await axios.get(

                    'https://8080-fbbbdddaedccdadebaddbeedfbeaacdffaef.premiumproject.examly.io/api/Organ-availability'

                );

                setAvailability(response.data.unitsPerType || {});

                setErrorAvailability('');

            } catch (err) {

                setErrorAvailability('Failed to load organ availability');

            } finally {

                setLoadingAvailability(false);

            }

        };

        fetchAvailability();

    }, []);



    // Filter & sort

    useEffect(() => {

        let filtered = [...requests];

        if (organTypeFilter) {

            filtered = filtered.filter((request) => request.organType === organTypeFilter);

        }

        if (statusFilter) {

            filtered = filtered.filter((request) => request.status === statusFilter);

        }

        if (sortBy) {

            filtered.sort((a, b) => {

                switch (sortBy) {

                    case 'urgency': {

                        const urgencyOrder = { HIGH: 3, MEDIUM: 2, LOW: 1 };

                        return urgencyOrder[b.urgency] - urgencyOrder[a.urgency];

                    }

                    case 'date_asc':

                        return new Date(a.requestDate) - new Date(b.requestDate);

                    case 'date_desc':

                        return new Date(b.requestDate) - new Date(a.requestDate);

                    default:

                        return 0;

                }

            });

        }

        setFilteredRequests(filtered);

    }, [requests, organTypeFilter, statusFilter, sortBy]);



    // Form input handler

    const handleFormChange = (e) => {

        const { name, value } = e.target;

        setFormData({ ...formData, [name]: value });

    };



    // Form submit handler

    const handleFormSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(

                'https://8080-fbbbdddaedccdadebaddbeedfbeaacdffaef.premiumproject.examly.io/api/requests',

                formData

            );

            setMessage('Organ request created successfully!');

            setRequests((prev) => [...prev, response.data]); // instantly update dashboard

            setFormData({

                hospitalName: '',

                organType: '',

                unitsRequired: 1,

                urgency: '',

                patientName: '',

                contactPerson: '',

                contactNumber: '',

                requestDate: '',

                status: 'PENDING'

            });

        } catch (error) {

            console.error('Error creating request:', error);

            setMessage('Failed to create organ request.');

        }

    };



    if (loadingRequests || loadingAvailability) {

        return <div>Loading...</div>;

    }

    if (errorRequests) {

        return <div>{errorRequests}</div>;

    }

    if (errorAvailability) {

        return <div>{errorAvailability}</div>;

    }



    return (

        <div className="organ-dashboard">

            <h2>Create Organ Request</h2>

            {message && <p className="message">{message}</p>}

            <form className="organ-request-form" onSubmit={handleFormSubmit}>

                <label>Hospital Name:</label>

                <input type="text" name="hospitalName" value={formData.hospitalName} onChange={handleFormChange} required />

                <label>Organ Type:</label>

                <select name="organType" value={formData.organType} onChange={handleFormChange} required >
                    <option value="">Select organ type</option>

                    <option value="A+">A+</option>

                    <option value="A-">A-</option>

                    <option value="B+">B+</option>

                    <option value="B-">B-</option>

                    <option value="AB+">AB+</option>

                    <option value="AB-">AB-</option>

                    <option value="O+">O+</option>

                    <option value="O-">O-</option>
                </select>

                <label>Units Required:</label>

                <input type="number" name="unitsRequired" value={formData.unitsRequired} onChange={handleFormChange} min="1" required />

                <label>Urgency:</label>

                <select name="urgency" value={formData.urgency} onChange={handleFormChange} required>

                    <option value="">Select urgency</option>

                    <option value="LOW">LOW</option>

                    <option value="MEDIUM">MEDIUM</option>

                    <option value="HIGH">HIGH</option>

                </select>

                <label>Patient Name:</label>

                <input type="text" name="patientName" value={formData.patientName} onChange={handleFormChange} required />

                <label>Contact Person:</label>

                <input type="text" name="contactPerson" value={formData.contactPerson} onChange={handleFormChange} required />

                <label>Contact Number:</label>

                <input type="tel" name="contactNumber" value={formData.contactNumber} onChange={handleFormChange} pattern="[0-9]{10}" required />

                <label>Request Date:</label>

                <input type="date" name="requestDate" value={formData.requestDate} onChange={handleFormChange} required />

                <label>Status:</label>

                <select name="status" value={formData.status} onChange={handleFormChange}>

                    <option value="PENDING">PENDING</option>

                    <option value="FULFILLED">FULFILLED</option>

                    <option value="CANCELLED">CANCELLED</option>

                </select>

                <button type="submit">Submit Request</button>

            </form>



            <h2>Organ Requests</h2>

            <div className="filters">

                <select data-testid="Organtype-filter" value={organTypeFilter} onChange={(e) => setOrganTypeFilter(e.target.value)}>

                    <option value="">All Organ Types</option>

                    <option value="A+">A+</option>

                    <option value="A-">A-</option>

                    <option value="B+">B+</option>

                    <option value="B-">B-</option>

                    <option value="AB+">AB+</option>

                    <option value="AB-">AB-</option>

                    <option value="O+">O+</option>

                    <option value="O-">O-</option>

                </select>

                <select data-testid="status-filter" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>

                    <option value="">All Statuses</option>

                    <option value="PENDING">PENDING</option>

                    <option value="FULFILLED">FULFILLED</option>

                    <option value="CANCELLED">CANCELLED</option>

                </select>

                <select data-testid="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>

                    <option value="">Sort By</option>

                    <option value="urgency">Urgency</option>

                    <option value="date_asc">Date (Ascending)</option>

                    <option value="date_desc">Date (Descending)</option>

                </select>

            </div>



            <table data-testid="requests-table">

                <thead>

                    <tr>

                        <th>Hospital</th>

                        <th>Patient</th>

                        <th>Organ Type</th>

                        <th>Units Required</th>

                        <th>Urgency</th>

                        <th>Request Date</th>

                        <th>Status</th>

                        <th>Availability</th>

                    </tr>

                </thead>

                <tbody>

                    {filteredRequests.map((request) => {

                        const availableUnits = availability[request.organType] || 0;

                        const isAvailable = availableUnits >= request.unitsRequired;

                        return (

                            <tr key={request.id} data-testid={`request-row-${request.id}`} style={{ backgroundColor: isAvailable ? 'white' : '#ffe6e6' }}>

                                <td>{request.hospitalName}</td>

                                <td>{request.patientName}</td>

                                <td>{request.organType}</td>

                                <td>{request.unitsRequired}</td>

                                <td data-testid="urgency-cell">{request.urgency}</td>

                                <td>{request.requestDate}</td>

                                <td>{request.status}</td>

                                <td>

                                    {isAvailable ? (

                                        <span style={{ color: 'green', fontWeight: '600' }}>Available ({availableUnits})</span>

                                    ) : (

                                        <span style={{ color: 'red', fontWeight: '700' }}>Insufficient ({availableUnits})</span>

                                    )}

                                </td>

                            </tr>

                        );

                    })}

                </tbody>

            </table>

            {filteredRequests.length === 0 && requests.length > 0 && <div className="no-requests">No requests found</div>}

        </div>

    );

};



export default OrganRequestDashboard;

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        


// import React, { useState, useEffect } from 'react';

// import './OrganRequestDashboard.css';

// import axios from 'axios';



// if (process.env.NODE_ENV === 'test') {

//     require('@testing-library/jest-dom');

// }



// const OrganRequestDashboard = () => {

//     const [requests, setRequests] = useState([]);

//     const [filteredRequests, setFilteredRequests] = useState([]);

//     const [organTypeFilter, setOrganTypeFilter] = useState('');

//     const [statusFilter, setStatusFilter] = useState('');

//     const [sortBy, setSortBy] = useState('');

//     const [availability, setAvailability] = useState({});

//     const [loadingRequests, setLoadingRequests] = useState(true);

//     const [loadingAvailability, setLoadingAvailability] = useState(true);

//     const [errorRequests, setErrorRequests] = useState('');

//     const [errorAvailability, setErrorAvailability] = useState('');



//     // Fetch organ requests

//     useEffect(() => {

//         const fetchRequests = async () => {

//             try {

//                 const response = await axios.get(

//                     'https://8080-fbbbdddaedccdadebaddbeedfbeaacdffaef.premiumproject.examly.io/api/requests'

//                 );

//                 setRequests(response.data);

//                 setFilteredRequests(response.data);

//                 setErrorRequests('');

//             } catch (err) {

//                 setErrorRequests('Failed to load requests');

//             } finally {

//                 setLoadingRequests(false);

//             }

//         };



//         fetchRequests();

//     }, []);



//     // Fetch organ availability

//     useEffect(() => {

//         const fetchAvailability = async () => {

//             try {

//                 const response = await axios.get(

//                     'https://8080-fbbbdddaedccdadebaddbeedfbeaacdffaef.premiumproject.examly.io/api/Organ-availability'

//                 );

//                 setAvailability(response.data.unitsPerType || {});

//                 setErrorAvailability('');

//             } catch (err) {

//                 setErrorAvailability('Failed to load organ availability');

//             } finally {

//                 setLoadingAvailability(false);

//             }

//         };



//         fetchAvailability();

//     }, []);



//     // Filter and sort requests based on user inputs

//     useEffect(() => {

//         let filtered = [...requests];



//         if (organTypeFilter) {

//             filtered = filtered.filter((request) => request.organType === organTypeFilter);

//         }



//         if (statusFilter) {

//             filtered = filtered.filter((request) => request.status === statusFilter);

//         }



//         if (sortBy) {

//             filtered.sort((a, b) => {

//                 switch (sortBy) {

//                     case 'urgency': {

//                         const urgencyOrder = { HIGH: 3, MEDIUM: 2, LOW: 1 };

//                         return urgencyOrder[b.urgency] - urgencyOrder[a.urgency];

//                     }

//                     case 'date_asc':

//                         return new Date(a.requestDate) - new Date(b.requestDate);

//                     case 'date_desc':

//                         return new Date(b.requestDate) - new Date(a.requestDate);

//                     default:

//                         return 0;

//                 }

//             });

//         }



//         setFilteredRequests(filtered);

//     }, [requests, organTypeFilter, statusFilter, sortBy]);



//     const handleOrganTypeFilterChange = (e) => {

//         setOrganTypeFilter(e.target.value);

//     };



//     const handleStatusFilterChange = (e) => {

//         setStatusFilter(e.target.value);

//     };



//     const handleSortChange = (e) => {

//         setSortBy(e.target.value);

//     };



//     // Show loading or error messages if needed

//     if (loadingRequests || loadingAvailability) {

//         return <div>Loading...</div>;

//     }



//     if (errorRequests) {

//         return <div>{errorRequests}</div>;

//     }



//     if (errorAvailability) {

//         // You can choose to show error or ignore availability error and just show requests

//         return <div>{errorAvailability}</div>;

//     }



//     return (

//         <div className="organ-dashboard">

//             <h2>Organ Requests</h2>



//             <div className="filters">

//                 <select data-testid="Organtype-filter" value={organTypeFilter} onChange={handleOrganTypeFilterChange}>

//                     <option value="">All Organ Types</option>

//                     <option value="A+">A+</option>

//                     <option value="A-">A-</option>

//                     <option value="B+">B+</option>

//                     <option value="B-">B-</option>

//                     <option value="AB+">AB+</option>

//                     <option value="AB-">AB-</option>

//                     <option value="O+">O+</option>

//                     <option value="O-">O-</option>

//                 </select>



//                 <select data-testid="status-filter" value={statusFilter} onChange={handleStatusFilterChange}>

//                     <option value="">All Statuses</option>

//                     <option value="PENDING">PENDING</option>

//                     <option value="FULFILLED">FULFILLED</option>

//                     <option value="CANCELLED">CANCELLED</option>

//                 </select>



//                 <select data-testid="sort-select" value={sortBy} onChange={handleSortChange}>

//                     <option value="">Sort By</option>

//                     <option value="urgency">Urgency</option>

//                     <option value="date_asc">Date (Ascending)</option>

//                     <option value="date_desc">Date (Descending)</option>

//                 </select>

//             </div>



//             <table data-testid="requests-table">

//                 <thead>

//                     <tr>

//                         <th>Hospital</th>

//                         <th>Patient</th>

//                         <th>Organ Type</th>

//                         <th>Units Required</th>

//                         <th>Urgency</th>

//                         <th>Request Date</th>

//                         <th>Status</th>

//                         <th>Availability</th>

//                     </tr>

//                 </thead>

//                 <tbody>

//                     {filteredRequests.map((request) => {

//                         const availableUnits = availability[request.organType] || 0;

//                         const isAvailable = availableUnits >= request.unitsRequired;



//                         return (

//                             <tr

//                                 key={request.id}

//                                 data-testid={`request-row-${request.id}`}

//                                 style={{ backgroundColor: isAvailable ? 'white' : '#ffe6e6' }} // light red if insufficient

//                             >

//                                 <td>{request.hospitalName}</td>

//                                 <td>{request.patientName}</td>

//                                 <td>{request.organType}</td>

//                                 <td>{request.unitsRequired}</td>

//                                 <td data-testid="urgency-cell">{request.urgency}</td>

//                                 <td>{request.requestDate}</td>

//                                 <td>{request.status}</td>

//                                 <td>

//                                     {isAvailable ? (

//                                         <span style={{ color: 'green', fontWeight: '600' }}>Available ({availableUnits})</span>

//                                     ) : (

//                                         <span style={{ color: 'red', fontWeight: '700' }}>

//                                             Insufficient ({availableUnits})

//                                         </span>

//                                     )}

//                                 </td>

//                             </tr>

//                         );

//                     })}

//                 </tbody>

//             </table>



//             {filteredRequests.length === 0 && requests.length > 0 && (

//                 <div className="no-requests">No requests found</div>

//             )}

//         </div>

//     );

// };



// export default OrganRequestDashboard;


                                                                                                             
// import React, { useState, useEffect } from 'react';
// import './OrganRequestDashboard.css';
// import axios from 'axios';
// if (
//     process.env.NODE_ENV === 'test') {
//         require('@testing-library/jest-dom');
//         }
    

// const OrganRequestDashboard = () => {
//     const [requests, setRequests] = useState([]);
//     const [filteredRequests, setFilteredRequests] = useState([]);
//     const [organTypeFilter, setOrganTypeFilter] = useState('');
//     const [statusFilter, setStatusFilter] = useState('');
//     const [sortBy, setSortBy] = useState('');
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState('');

//     useEffect(() => {
//         const fetchRequests = async () => {
//             try {
//                 const response = await axios.get('https://8080-fbbbdddaedccdadebaddbeedfbeaacdffaef.premiumproject.examly.io/api/requests');
//                // const response = await axios.get('api/organ-requests');
//                 setRequests(response.data);
//                 setFilteredRequests(response.data);
//                 setError('');
//             } catch (err) {
//                 setError('Failed to load requests');
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchRequests();
//     }, []);

//     useEffect(() => {
//         let filtered = [...requests];

//         // Apply filters
//         if (organTypeFilter) {
//             filtered = filtered.filter(request => request.organType === organTypeFilter);
//         }

//         if (statusFilter) {
//             filtered = filtered.filter(request => request.status === statusFilter);
//         }

//         // Apply sorting
//         if (sortBy) {
//             filtered.sort((a, b) => {
//                 switch (sortBy) {
//                     case 'urgency':
//                         const urgencyOrder = { 'HIGH': 3, 'MEDIUM': 2, 'LOW': 1 };
//                         return urgencyOrder[b.urgency] - urgencyOrder[a.urgency];
//                     case 'date_asc':
//                         return new Date(a.requestDate) - new Date(b.requestDate);
//                     case 'date_desc':
//                         return new Date(b.requestDate) - new Date(a.requestDate);
//                     default:
//                         return 0;
//                 }
//             });
//         }

//         setFilteredRequests(filtered);
//     }, [requests, organTypeFilter, statusFilter, sortBy]);

//     const handleOrganTypeFilterChange = (e) => {
//         setOrganTypeFilter(e.target.value);
//     };

//     const handleStatusFilterChange = (e) => {
//         setStatusFilter(e.target.value);
//     };

//     const handleSortChange = (e) => {
//         setSortBy(e.target.value);
//     };

//     if (error) {
//         return <div>{error}</div>;
//     }

//     if (loading) {
//         return <div>Loading...</div>;
//     }

//     return (
//         <div className="organ-dashboard">
//             <h2>Organ Requests</h2>

//             <div className="filters">
//                 <select
//                     data-testid="Organtype-filter"
//                     value={organTypeFilter}
//                     onChange={handleOrganTypeFilterChange}
//                 >
//                     <option value="">All Organ Types</option>
//                     <option value="A+">A+</option>
//                     <option value="A-">A-</option>
//                     <option value="B+">B+</option>
//                     <option value="B-">B-</option>
//                     <option value="AB+">AB+</option>
//                     <option value="AB-">AB-</option>
//                     <option value="O+">O+</option>
//                     <option value="O-">O-</option>
//                 </select>

//                 <select
//                     data-testid="status-filter"
//                     value={statusFilter}
//                     onChange={handleStatusFilterChange}
//                 >
//                     <option value="">All Statuses</option>
//                     <option value="PENDING">PENDING</option>
//                     <option value="FULFILLED">FULFILLED</option>
//                     <option value="CANCELLED">CANCELLED</option>
//                 </select>

//                 <select
//                     data-testid="sort-select"
//                     value={sortBy}
//                     onChange={handleSortChange}
//                 >
//                     <option value="">Sort By</option>
//                     <option value="urgency">Urgency</option>
//                     <option value="date_asc">Date (Ascending)</option>
//                     <option value="date_desc">Date (Descending)</option>
//                 </select>
//             </div>

//             <table data-testid="requests-table">
//                 <thead>
//                     <tr>
//                         <th>Hospital</th>
//                         <th>Patient</th>
//                         <th>Organ Type</th>
//                         <th>Units Required</th>
//                         <th>Urgency</th>
//                         <th>Request Date</th>
//                         <th>Status</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {filteredRequests.map(request => (
//                         <tr key={request.id} data-testid={`request-row-${request.id}`}>
//                             <td>{request.hospitalName}</td>
//                             <td>{request.patientName}</td>
//                             <td>{request.organType}</td>
//                             <td>{request.unitsRequired}</td>
//                             <td data-testid="urgency-cell">{request.urgency}</td>
//                             <td>{request.requestDate}</td>
//                             <td>{request.status}</td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>

//             {filteredRequests.length === 0 && requests.length > 0 && (
//                 <div className="no-requests">No requests found</div>
//             )}
//         </div>
//     );
// };

// export default OrganRequestDashboard;