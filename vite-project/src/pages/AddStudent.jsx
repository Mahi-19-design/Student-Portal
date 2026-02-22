import React, { useState } from 'react';

const AddStudent = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        gender: 'Male' // Default selection
    });

    const [errors, setErrors] = useState({});
    const [successMsg, setSuccessMsg] = useState('');
    const [newlyAdded, setNewlyAdded] = useState(null);

    const validate = () => {
        let newErrors = {};
        if (!formData.name.trim()) {
            newErrors.name = 'Name cannot be empty';
        }

        if (!formData.email.includes('@')) {
            newErrors.email = 'Email must contain "@"';
        }

        // Check if phone matches exactly 10 digits
        const phoneRegex = /^\d{10}$/;
        if (!phoneRegex.test(formData.phone)) {
            newErrors.phone = 'Phone must be exactly 10 digits';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSuccessMsg('');
        setNewlyAdded(null);

        if (validate()) {
            const newStudent = { ...formData, id: Date.now() };

            // Store in localStorage
            let students = [];
            const saved = localStorage.getItem('students');
            if (saved) {
                try {
                    students = JSON.parse(saved);
                } catch (err) {
                    students = [];
                }
            }

            students.push(newStudent);
            localStorage.setItem('students', JSON.stringify(students));

            // Show success
            setSuccessMsg(`Student ${formData.name} added successfully!`);
            setNewlyAdded(newStudent);

            // Clear fields
            setFormData({
                name: '',
                email: '',
                phone: '',
                gender: 'Male'
            });
            setErrors({});
        }
    };

    return (
        <div className="page-container" style={{ maxWidth: '600px', margin: '2rem auto' }}>
            <h1 className="page-title">Add Student</h1>

            {successMsg && <div className="success-message">{successMsg}</div>}

            <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>

                <div className="form-group">
                    <label>Gender</label>
                    <div className="radio-group">
                        <label className="radio-item">
                            <input
                                type="radio"
                                name="gender"
                                value="Male"
                                checked={formData.gender === 'Male'}
                                onChange={handleChange}
                            />
                            Male
                        </label>
                        <label className="radio-item">
                            <input
                                type="radio"
                                name="gender"
                                value="Female"
                                checked={formData.gender === 'Female'}
                                onChange={handleChange}
                            />
                            Female
                        </label>
                    </div>
                </div>

                <button type="submit" className="btn-submit">Add Student</button>
            </form>

            {newlyAdded && (
                <div style={{ marginTop: '30px' }}>
                    <h3>Recently Added:</h3>
                    <div className="student-card" style={{ marginTop: '10px' }}>
                        <h3>{newlyAdded.name}</h3>
                        <p><strong>Email:</strong> {newlyAdded.email}</p>
                        <p><strong>Phone:</strong> {newlyAdded.phone}</p>
                        <p><strong>Gender:</strong> {newlyAdded.gender}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AddStudent;
