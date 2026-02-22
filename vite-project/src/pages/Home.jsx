import React, { useState, useEffect } from 'react';

const Home = () => {
    const [studentsCount, setStudentsCount] = useState(0);

    useEffect(() => {
        // Read from localStorage
        const savedStudents = localStorage.getItem('students');
        if (savedStudents) {
            try {
                const parsed = JSON.parse(savedStudents);
                setStudentsCount(parsed.length);
            } catch (error) {
                setStudentsCount(0);
            }
        } else {
            setStudentsCount(0);
        }
    }, []);

    return (
        <div className="page-container">
            <h1 className="page-title">Student Portal</h1>
            <div style={{ fontSize: '1.2rem', marginTop: '20px' }}>
                {studentsCount === 0 ? (
                    <p>No students added yet.</p>
                ) : (
                    <p>
                        Total number of students: <strong>{studentsCount}</strong>
                    </p>
                )}
            </div>
        </div>
    );
};

export default Home;
