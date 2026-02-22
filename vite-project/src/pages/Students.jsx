import React, { useState, useEffect } from 'react';

const Students = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);
                const response = await fetch('https://jsonplaceholder.typicode.com/users');
                if (!response.ok) {
                    throw new Error('Failed to fetch data');
                }
                const data = await response.json();
                setUsers(data.slice(0, 6)); // Display only the first 6 users
            } catch (err) {
                setError('Error fetching students data: ' + err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    return (
        <div className="page-container">
            <h1 className="page-title">Students (API Page)</h1>

            {loading && <div className="loading">Loading...</div>}

            {error && <div className="error">{error}</div>}

            {!loading && !error && (
                <div className="cards-grid">
                    {users.map(user => (
                        <div key={user.id} className="student-card">
                            <h3>{user.name}</h3>
                            <p><strong>Email:</strong> {user.email}</p>
                            <p><strong>Phone:</strong> {user.phone}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Students;
