const User = require("../models/user");

const registerUser = async (req, res) => {

    try {
        const { name, email, password } = req.body
        if (!name && !password && !email) {
            return res.status(400).json({ message: "Information missing" })
        }
        const exists = await User.findOne({ email });

        if (exists) {
            return res.status(400).json({ message: "Email already exists" })
        }

        const user = await User.create({ name, email, password });
        res.status(201).json({ message: "Account Created Successfully", user })

    } catch (error) {
        console.log(`error while register user`)
        res.status(500).json({ message: "Error while register", error: error.message })
    }
}

module.exports = { registerUser }