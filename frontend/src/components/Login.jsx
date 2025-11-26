import React, { useState } from 'react';
import axios from 'axios';
import '../App.css';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [form, setForm] = useState({ 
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
            const res = await axios.post('http://localhost:5000/api/auth/login', form);
            localStorage.setItem('user', JSON.stringify(res.data));
            navigate('/dashboard');
        } catch (err) {
            alert(err.response.data.msg);
        }
    };

    return (
        <div className="form-container">
            <h2 >Login</h2>
            <form className="form-box" onSubmit={handleSubmit}>
                <label>Email</label>
                <input  placeholder='Enter your Email' name="email" type="email" value={form.email} onChange={handleChange} required />

                <label>Password</label>
                <input placeholder='Enter your Password'  name="password" type="password" value={form.password} onChange={handleChange} required />

                <div className='info'>
                    <p>Remember Me?</p>
                    <p>Forgot Password?</p>
                </div>

                <button type="submit">Login</button>
            </form>
        </div>
    );
};

export default Login;
