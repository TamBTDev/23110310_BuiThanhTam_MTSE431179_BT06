const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

require("dotenv").config();

const saltRounds = 10;


const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePassword = (password) => {
  return password && password.length >= 6;
};


const createUserService = async (name, email, password) => {
  try {
    // Validate input
    if (!name || !email || !password) {
      return {
        EC: 1,
        EM: "Thiếu dữ liệu!",
      };
    }

    // Validate name length
    if (name.trim().length < 2) {
      return {
        EC: 1,
        EM: "Tên phải có ít nhất 2 ký tự!",
      };
    }

    // Validate email format
    if (!validateEmail(email)) {
      return {
        EC: 1,
        EM: "Email không hợp lệ!",
      };
    }

    // Validate password strength
    if (!validatePassword(password)) {
      return {
        EC: 1,
        EM: "Mật khẩu phải có ít nhất 6 ký tự!",
      };
    }

    // Check email tồn tại
    const user = await User.findOne({
      where: { email },
    });

    if (user) {
      return {
        EC: 1,
        EM: "Email đã tồn tại!",
      };
    }

    // Hash password
    const hashPassword = await bcrypt.hash(password, saltRounds);

    // Create user
    await User.create({
      name,
      email,
      password: hashPassword,
      role: "USER",
    });

    return {
      EC: 0,
      EM: "Đăng ký thành công",
    };
  } catch (error) {
    console.log(error);

    return {
      EC: -1,
      EM: "Lỗi server",
    };
  }
};


const loginService = async (email, password) => {
  try {
    if (!email || !password) {
      return {
        EC: 1,
        EM: "Thiếu email hoặc password",
      };
    }

    // Validate email format
    if (!validateEmail(email)) {
      return {
        EC: 1,
        EM: "Email không hợp lệ",
      };
    }

    // Find user
    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      return {
        EC: 1,
        EM: "Email/Password không hợp lệ",
      };
    }

    // Check password tồn tại
    if (!user.password) {
      return {
        EC: 1,
        EM: "Tài khoản lỗi dữ liệu",
      };
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return {
        EC: 1,
        EM: "Email/Password không hợp lệ",
      };
    }

    // Payload JWT
    const payload = {
      email: user.email,
      name: user.name,
      role: user.role,
    };

    // Create token
    const access_token = jwt.sign(
      payload,
      process.env.JWT_ACCESS_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRE,
      }
    );

    return {
      EC: 0,
      EM: "Đăng nhập thành công",
      access_token,
      user: payload,
    };
  } catch (error) {
    console.log(error);

    return {
      EC: -1,
      EM: "Lỗi server",
    };
  }
};

// ====================== FORGOT PASSWORD ======================
const forgotPasswordService = async (email) => {
  try {
    if (!email) {
      return {
        EC: 1,
        EM: "Vui lòng nhập email",
      };
    }

    // Validate email format
    if (!validateEmail(email)) {
      return {
        EC: 1,
        EM: "Email không hợp lệ",
      };
    }

    // Find user
    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      return {
        EC: 1,
        EM: "Email không tồn tại trong hệ thống!",
      };
    }

    // Create reset token
    const resetToken = jwt.sign(
      { email: user.email },
      process.env.JWT_RESET_SECRET,
      {
        expiresIn: "15m",
      }
    );

    // Fake send email
    console.log("\n========================================");
    console.log("[GIẢ LẬP GỬI EMAIL] Link Reset Password:");
    console.log(
      `http://localhost:5173/reset-password?token=${resetToken}`
    );
    console.log("========================================\n");

    return {
      EC: 0,
      EM: "Vui lòng kiểm tra Terminal Backend để lấy link reset password!",
    };
  } catch (error) {
    console.log(error);

    return {
      EC: -1,
      EM: "Lỗi server",
    };
  }
};

// ====================== RESET PASSWORD ======================
const resetPasswordService = async (token, newPassword) => {
  try {
    if (!token || !newPassword) {
      return {
        EC: 1,
        EM: "Thiếu dữ liệu",
      };
    }

    // Validate new password strength
    if (!validatePassword(newPassword)) {
      return {
        EC: 1,
        EM: "Mật khẩu phải có ít nhất 6 ký tự",
      };
    }

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_RESET_SECRET
    );

    // Hash new password
    const hashPassword = await bcrypt.hash(
      newPassword,
      saltRounds
    );

    // Update password
    await User.update(
      {
        password: hashPassword,
      },
      {
        where: {
          email: decoded.email,
        },
      }
    );

    return {
      EC: 0,
      EM: "Cập nhật mật khẩu thành công!",
    };
  } catch (error) {
    console.log(error);

    return {
      EC: 1,
      EM: "Token hết hạn hoặc không hợp lệ!",
    };
  }
};

// ====================== GET USERS ======================
const getUserService = async () => {
  try {
    const users = await User.findAll({
      attributes: {
        exclude: ["password"],
      },
    });

    return {
      EC: 0,
      data: users,
    };
  } catch (error) {
    console.log(error);

    return {
      EC: -1,
      EM: "Lỗi server",
    };
  }
};

// ====================== CHANGE PASSWORD ======================
const changePasswordService = async (email, oldPassword, newPassword) => {
  try {
    if (!email || !oldPassword || !newPassword) {
      return { EC: 1, EM: "Vui lòng điền đầy đủ thông tin" };
    }
    
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return { EC: 1, EM: "Người dùng không tồn tại" };
    }
    
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return { EC: 1, EM: "Mật khẩu cũ không chính xác" };
    }
    
    if (!validatePassword(newPassword)) {
      return { EC: 1, EM: "Mật khẩu mới phải có ít nhất 6 ký tự" };
    }
    
    const hashPassword = await bcrypt.hash(newPassword, saltRounds);
    user.password = hashPassword;
    await user.save();
    
    return { EC: 0, EM: "Đổi mật khẩu thành công" };
  } catch (error) {
    console.log(error);
    return { EC: -1, EM: "Lỗi server" };
  }
};

module.exports = {
  createUserService,
  loginService,
  forgotPasswordService,
  resetPasswordService,
  getUserService,
  changePasswordService,
};