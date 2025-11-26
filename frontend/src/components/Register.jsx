import React, { useState } from 'react';
import axios from 'axios';
import '../App.css';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [form, setForm] = useState({ 
        name: '', 
        dob: '', 
        email: '', 
        password: '' 
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ 
            ...form, 
            [e.target.name]: e.target.value 
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/register', form);
            localStorage.setItem('user', JSON.stringify(res.data));
            navigate('/dashboard');
        } catch (err) {
            alert(err.response.data.msg);
        }
    };

    return (
        <div className="form-container">
            <h2>Register</h2>
            <form className="form-box" onSubmit={handleSubmit}>
                <label>Name</label>
                <input placeholder='Enter your name' name="name" type="text" value={form.name} onChange={handleChange} required />

                <label>Date of Birth</label>
                <input placeholder='Enter your DOB' name="dob" type="date" value={form.dob} onChange={handleChange} required />

                <label>Email</label>
                <input placeholder='Enter your email' name="email" type="email" value={form.email} onChange={handleChange} required />

                <label>Password</label>
                <input placeholder='Enter your password' name="password" type="password" value={form.password} onChange={handleChange} required />

                <button type="submit">Register</button>
            </form>
        </div>
    );
};

export default Register;
