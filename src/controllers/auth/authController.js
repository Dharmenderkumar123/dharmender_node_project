const jwt = require('jsonwebtoken');
const { User } = require('../../../models/ModelRegistry');
const ApiResponse = require('../../utils/apiResponse');

class AuthController {
 static async register(req, res) {
        try {
            const { name, email, password, role } = req.body;
            const existingUser = await User.findByEmail(email);
            if (existingUser) {
                return ApiResponse.error(res, 'User already exists.', 400);
            }
            const newUser = await User.createUser({ name, email, password, role });
            if (role === 'Freelancer') {
                await FreelancerModel.syncFreelancerServices(newUser.id);
            }
            return ApiResponse.success(res, 'Registered successfully', newUser.toJSON(), 201);
        } catch (error) {
            console.error("Registration Error:", error);
            return ApiResponse.error(res, 'Something went wrong.', 500, error.message);
        }
    }

    static async login(req, res) {
        try {
            const { email, password } = req.body;
            const user = await User.findByEmail(email);
            if (!user) {
                return ApiResponse.error(res, 'Your credentials are wrong', 401);
            }
            const isPasswordMatch = await user.validatePassword(password);
            if (!isPasswordMatch) {
                return ApiResponse.error(res, 'Your password is incorrect', 401);
            }
            const token = AuthController.generateToken(user);
            const userResponse = user.toJSON();
            userResponse.token = token;
            return ApiResponse.success(res, 'User logged in successfully', userResponse, 200);

        } catch (error) {
            console.error("Login Error:", error);
            return ApiResponse.error(res, 'Something went wrong', 500, error.message);
        }
    }

    static generateToken(user) {
        const secret = process.env.JWT_SECRET;
        
        if (!secret) {
            throw new Error('JWT_SECRET is not defined in environment variables');
        }
        
        return jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            secret
        );
    }
}

module.exports = AuthController;