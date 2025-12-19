
import React, { useState, useEffect } from 'react';
import './DonorRegistrationForm.css';
import axios from 'axios';
if (process.env.NODE_ENV === 'test') {
    require('@testing-library/jest-dom');
}

const DonorRegistrationForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: '',
        organType: '',
        contactNumber: '',
        email: '',
        address: '',
        lastDonationDate: ''
    });

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [donors, setDonors] = useState([]);

    const [loadingDonors, setLoadingDonors] = useState(true);

    const [donorError, setDonorError] = useState('');



    // Fetch all donors on component mount and after each successful registration

    const fetchDonors = async () => {

        setLoadingDonors(true);

        setDonorError('');

        try {

            const response = await axios.get(

                'https://8080-fbbbdddaedccdadebaddbeedfbeaacdffaef.premiumproject.examly.io/api/donors'

            );

            setDonors(response.data || []);

        } catch (err) {

            setDonorError('Failed to load donors');

        } finally {

            setLoadingDonors(false);

        }

    };



    useEffect(() => {

        fetchDonors();

    }, []);


    const validateField = (name, value) => {
        const newErrors = { ...errors };

        switch (name) {
            case 'name':
                if (value.length < 3) {
                    newErrors.name = 'Name must be at least 3 characters';
                } else {
                    delete newErrors.name;
                }
                break;
            case 'age':
                const ageNum = parseInt(value);
                if (ageNum < 18) {
                    newErrors.age = 'Donor must be at least 18';
                } else {
                    delete newErrors.age;
                }
                break;
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    newErrors.email = 'Must be a valid email address';
                } else {
                    delete newErrors.email;
                }
                break;
            default:
                break;
        }

        setErrors(newErrors);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        validateField(name, value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setMessage('');
        console.info(formData)
        try {

            const submitData = {
                name: formData.name,
                age: parseInt(formData.age),
                gender: formData.gender,
                organType: formData.organType,
                contactNumber: formData.contactNumber,
                email: formData.email,
                address: formData.address,
                lastDonationDate: formData.lastDonationDate || null
            };

            const response = await axios.post('https://8080-fbbbdddaedccdadebaddbeedfbeaacdffaef.premiumproject.examly.io/api/donors', submitData);
            //const response = await axios.post('http://localhost:8080/api/donors', submitData);
            setMessage('Registration successful!');

            // Reset form
            setFormData({
                name: '',
                age: '',
                gender: '',
                organType: '',
                contactNumber: '',
                email: '',
                address: '',
                lastDonationDate: ''
            });
            fetchDonors();
        } catch (error) {
            const errorMessage = error.response?.data?.message || 'Registration failed';
            setMessage(errorMessage);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div>
            <h2>Register asOrgan Donor</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <input
                        data-testid="name-input"
                        name="name"
                        type="text"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                    />
                    {errors.name && <div>{errors.name}</div>}
                </div>

                <div>
                    <input
                        data-testid="age-input"
                        name="age"
                        type="number"
                        placeholder="Age"
                        value={formData.age}
                        onChange={handleChange}
                        onBlur={handleBlur}
                    />
                    {errors.age && <div>{errors.age}</div>}
                </div>

                <div>
                    <select
                        data-testid="gender-select"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div>
                    <select
                        data-testid="Organtype-select"
                        name="organType"
                        value={formData.organType}
                        onChange={handleChange}
                    >
                        <option value="">Select Organ Type</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                    </select>
                </div>

                <div>
                    <input
                        data-testid="contact-input"
                        name="contactNumber"
                        type="tel"
                        placeholder="Contact Number"
                        value={formData.contactNumber}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <input
                        data-testid="email-input"
                        name="email"
                        type="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                    />
                    {errors.email && <div>{errors.email}</div>}
                </div>

                <div>
                    <input
                        data-testid="address-input"
                        name="address"
                        type="text"
                        placeholder="Address"
                        value={formData.address}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <input
                        data-testid="lastdonation-input"
                        name="lastDonationDate"
                        type="date"
                        value={formData.lastDonationDate}
                        onChange={handleChange}
                    />
                </div>

                <button
                    data-testid="submit-button"
                    type="submit"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Submitting...' : 'Register'}
                </button>
            </form>

            {message && <div>{message}</div>}

            <hr />
            <h3>Registered Donors</h3>



            {loadingDonors && <p>Loading donors...</p>}

            {donorError && <p style={{ color: 'red' }}>{donorError}</p>}



            {!loadingDonors && donors.length === 0 && <p>No donors found.</p>}



            {!loadingDonors && donors.length > 0 && (

                <table

                    border="1"

                    cellPadding="5"

                    style={{ borderCollapse: 'collapse', marginTop: '10px', width: '100%' }}

                >

                    <thead>

                        <tr>

                            <th>Name</th>

                            <th>Age</th>

                            <th>Gender</th>

                            <th>Organ Type</th>

                            <th>Contact</th>

                            <th>Email</th>

                            <th>Address</th>

                            <th>Last Donation</th>

                        </tr>

                    </thead>

                    <tbody>

                        {donors.map((donor, idx) => (

                            <tr key={donor.id || idx}>

                                <td>{donor.name}</td>

                                <td>{donor.age}</td>

                                <td>{donor.gender}</td>

                                <td>{donor.organType}</td>

                                <td>{donor.contactNumber}</td>

                                <td>{donor.email}</td>

                                <td>{donor.address}</td>

                                <td>

                                    {donor.lastDonationDate

                                        ? new Date(donor.lastDonationDate).toLocaleDateString()

                                        : 'N/A'}

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            )}

        </div>
    );
};

export default DonorRegistrationForm;