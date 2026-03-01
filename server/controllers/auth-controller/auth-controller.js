const User = require("../../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
    const { userName, userEmail, password, role } = req.body;
    try {
        const existingUser = await User.findOne({
            $or: [
                { userName },
                { userEmail }
            ]
        })
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists"
            })
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            userName,
            userEmail,
            password: hashedPassword,
            role
        })
        await newUser.save();
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            newUser
        })
    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Some error occured"
        })
    }
}

const loginUser = async (req, res) => {
    const { userEmail, password } = req.body;
    try {
        const checkUser = await User.findOne({ userEmail });
        if (!checkUser || !(await bcrypt.compare(password, checkUser.password)))
            return res.status(400).json({
                success: false,
                message: "Invalid credentials"
            })
        const accessToken = jwt.sign({
            _id: checkUser._id,
            role: checkUser.role,
            userName: checkUser.userName,
            userEmail: checkUser.userEmail
        }, process.env.JWT_SECRET || "default_secret", {
            expiresIn: "1d"
        })
        res.status(200).json({
            success: true,
            message: "User logged in successfully",
            data: {
                accessToken,
                user: {
                    _id: checkUser._id,
                    role: checkUser.role,
                    userName: checkUser.userName,
                    userEmail: checkUser.userEmail
                }
            }
        })
    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Some error occured"
        })
    }
}

module.exports = { registerUser, loginUser }
