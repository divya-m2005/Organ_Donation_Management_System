import React from "react";

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import DonorRegistrationForm from "./components/DonorRegistrationForm";

import OrganAvailabilityComponent from "./components/OrganAvailabilityComponent";

import OrganRequestDashboard from "./components/OrganRequestDashboard";



import "./App.css";



function Home() {

    return (

        <div className="home-page">

            <h2>Welcome to the Organ Donation Management System</h2>

            <p>

                Our mission is to connect organ donors with hospitals and organ banks to

                save lives efficiently.

            </p>

            <Link to="/donors" className="btn-register">

                Register as a Donor

            </Link>

        </div>

    );

}



function App() {

    return (

        <Router>

            <div className="app-wrapper">

                {/* Navbar */}

                <nav className="navbar">

                    <div className="navbar-logo">Organ Management System</div>

                    <ul className="navbar-links">

                        <li>

                            <Link to="/">Home</Link>

                        </li>

                        <li>

                            <Link to="/donors">Donor Registration</Link>

                        </li>

                        <li>

                            <Link to="/organ-availability">Organ Availability</Link>

                        </li>

                        <li>

                            <Link to="/requests">Organ Requests</Link>

                        </li>

                    </ul>

                </nav>



                {/* Header */}

                <header className="header">

                    <h1>Organ Donation Management System</h1>

                    <p>Connecting donors with hospitals efficiently</p>

                </header>



                {/* Main Content */}

                <main className="content-container">

                    <Routes>

                        <Route path="/" element={<Home />} />

                        <Route path="/donors" element={<DonorRegistrationForm />} />

                        <Route path="/organ-availability" element={<OrganAvailabilityComponent />} />

                        <Route path="/requests" element={<OrganRequestDashboard />} />

                        <Route

                            path="*"

                            element={

                                <div className="not-found">

                                    Page not found. Please select a page from the navigation menu.

                                </div>

                            }

                        />

                    </Routes>

                </main>



                {/* Footer */}

                <footer className="footer">

                    <p>© {new Date().getFullYear()} Organ Management System. All rights reserved.</p>

                </footer>

            </div>

        </Router>

    );

}



export default App;




// import React from 'react';

// import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// import DonorRegistrationForm from './components/DonorRegistrationForm';

// import OrganAvailabilityComponent from './components/OrganAvailabilityComponent';

// import OrganRequestDashboard from './components/OrganRequestDashboard';

// import './App.css';



// function App() {

//     return (

//         <Router>

//             <div className="App">

//                 <h1>Organ Donation Management System</h1>



//                 <nav>

//                     <ul style={{ listStyle: 'none', display: 'flex', gap: '15px' }}>

//                         <li><Link to="/donors">Donor Registration</Link></li>

//                         <li><Link to="/Organ-availability">Organ Availability</Link></li>

//                         <li><Link to="/requests">Organ Requests</Link></li>
//                     </ul>

//                 </nav>



//                 <Routes>

//                     <Route path="/donors" element={<DonorRegistrationForm />} />

//                     <Route path="/Organ-availability" element={<OrganAvailabilityComponent />} />

//                     <Route path="/requests" element={<OrganRequestDashboard />} />

//                     <Route path="*" element={<div>Welcome to Organ Donation Management System. Please select a page.</div>} />

//                 </Routes>

//             </div>

//         </Router>

//     );

// }



// export default App;



// import React from 'react';
// import DonorRegistrationForm from './components/DonorRegistrationForm';
// import OrganAvailabilityComponent from './components/OrganAvailabilityComponent';
// import OrganRequestDashboard from './components/OrganRequestDashboard';
// import './App.css';

// function App() {
//     return (
//         <div className="App">
//             <h1>Organ Donation Management System</h1>
//             <DonorRegistrationForm />
//             <OrganAvailabilityComponent />
//             <OrganRequestDashboard />
//         </div>
//     );
// }

// export default App;
