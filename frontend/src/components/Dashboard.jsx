import React, { useEffect, useState } from 'react';
import '../App.css';
import axios from 'axios';

const Dashboard = () => {
    const [users, setUsers] = useState([]);
    const token = JSON.parse(localStorage.getItem('user'))?.token;

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/auth/users', {
                    headers: { Authorization: token }
                });
                setUsers(res.data.users);
            } catch (err) {
                console.error('Error fetching users:', err.response?.data?.msg || err.message);
            }
        };

        if (token) fetchUsers();
    }, [token]);

    return (
        <div className="dashboard-container">
            <h2>All Registered Users</h2>
            <div className="table-data">
                <table className="user-table">
                    <thead>
                        <tr>
                            <th>S.No</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>DOB</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user, index) => (
                            <tr key={user._id}>
                                <td>{index + 1}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.dob}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;
