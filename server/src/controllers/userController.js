const { createUserService, loginService, forgotPasswordService, resetPasswordService,
getUserService, changePasswordService } = require('../services/userService');

const createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const data = await createUserService(name, email, password);
        
        if (data.EC === 0) {
            return res.status(201).json(data);
        } else if (data.EC === 1) {
            return res.status(400).json(data);
        } else {
            return res.status(500).json(data);
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({ EC: -1, EM: "Lỗi server" });
    }
}

const handleLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const data = await loginService(email, password);
        
        if (data.EC === 0) {
            return res.status(200).json(data);
        } else if (data.EC === 1) {
            return res.status(401).json(data);
        } else {
            return res.status(500).json(data);
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({ EC: -1, EM: "Lỗi server" });
    }
}

const handleForgotPassword = async (req, res) => {
    try {
        const data = await forgotPasswordService(req.body.email);
        
        if (data.EC === 0) {
            return res.status(200).json(data);
        } else if (data.EC === 1) {
            return res.status(400).json(data);
        } else {
            return res.status(500).json(data);
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({ EC: -1, EM: "Lỗi server" });
    }
}

const handleResetPassword = async (req, res) => {
    try {
        const data = await resetPasswordService(req.body.token, req.body.newPassword);
        
        if (data.EC === 0) {
            return res.status(200).json(data);
        } else if (data.EC === 1) {
            return res.status(400).json(data);
        } else {
            return res.status(500).json(data);
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({ EC: -1, EM: "Lỗi server" });
    }
}

const getUser = async (req, res) => {
    try {
        const data = await getUserService();
        
        if (data.EC === 0) {
            return res.status(200).json(data);
        } else {
            return res.status(500).json(data);
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({ EC: -1, EM: "Lỗi server" });
    }
}

const handleChangePassword = async (req, res) => {
    try {
        const { oldPassword, newPassword } = req.body;
        const email = req.user.email;
        const data = await changePasswordService(email, oldPassword, newPassword);
        
        if (data.EC === 0) {
            return res.status(200).json(data);
        } else if (data.EC === 1) {
            return res.status(400).json(data);
        } else {
            return res.status(500).json(data);
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({ EC: -1, EM: "Lỗi server" });
    }
}

module.exports = { createUser, handleLogin, handleForgotPassword, handleResetPassword, getUser, handleChangePassword };