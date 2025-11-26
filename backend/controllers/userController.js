import User from "../models/userModel.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const registerUser = async (req, res) => {
    const { name, dob, email, password } = req.body;
    if(!name || !dob || !email || !password){
        return res.status(400).json({
            msg: 'All Fields are required'
        })
    }

    try {
        const existing = await User.findOne({ email });
        if (existing){
            return res.status(400).json({ 
                msg: 'User already exists' 
            })
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({ 
            name, 
            dob, 
            email, 
            password: hashedPassword 
        });

        const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: '1d' })

        res.json({ 
            token, 
            user: { name, email, dob } 
        })
    } catch (err) {
        res.status(500).json({ 
            msg: err.message 
        });
    }
}

export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ 
                msg: 'User not found' 
            });
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch){ 
            return res.status(400).json({
                msg: 'Invalid credentials' 
            });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.json({ 
            token, 
            user: { 
                name: user.name, 
                email, 
                dob: user.dob 
            } 
        });
    } catch (err) {
        res.status(500).json({ 
            msg: err.message 
        });
    }
}


// Get user info
export const fetchUser = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json({ 
            users 
        });
    } catch (err) {
        res.status(500).json({ 
            msg: 'Server error' 
        });
    }

}