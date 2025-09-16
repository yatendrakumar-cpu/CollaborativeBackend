const { EmployeeModel } = require('../models/index')
const bcrypt = require('bcrypt')
const { generateToken, verifyToken } = require('../../middelware/authentication');
const { sequelize } = require('../models')
class AuthController {

    static async login(req, res, next) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const checkUser = await EmployeeModel.findOne({
            where: { email, password }
        });

        if (!checkUser) {
            return res.status(401).json({ success: false, message: "Invalid email or password" });
        }

        // 2. Generate token for authenticated user
        const token = await generateToken(checkUser);

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token
        });

    } catch (error) {
        console.error("Error during login:", error);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}


    static async verifyLocation(req, res, next) {
        try {
            const { email, password, location_id } = req.body;

            if (!email || !password || !location_id) {
                return res.status(400).json({ success: false, message: 'All fields are required' });
            }

            const checkUser = await EmployeeModel.findOne({
                raw: true,
                where: { email },
            });

            if (!checkUser) {
                return res.status(401).json({ success: false, message: 'Invalid username' });
            }

            const isPasswordValid = await bcrypt.compare(password, checkUser.password);
            if (!isPasswordValid) {
                return res.status(401).json({ success: false, message: 'Invalid password' });
            }

            const recordsetData = await sequelize.query(
                'EXEC Sp_CustomerPosLogin :email, :location_id',
                {
                    replacements: { email, location_id },
                    type: sequelize.QueryTypes.SELECT
                }
            );

            const accessResponse = recordsetData[0];
            if (accessResponse.statuscode === '200') {
                checkUser.location_id = location_id;
                checkUser.location_name = accessResponse.location_name
                const token = await generateToken(checkUser);

                return res.status(200).json({
                    success: true,
                    message: accessResponse.msg,
                    token
                });
            } else if (accessResponse.statuscode === '400') {
                return res.status(403).json({
                    success: false,
                    message: accessResponse.msg
                });
            } else if (accessResponse.statuscode === '404') {
                return res.status(404).json({
                    success: false,
                    message: accessResponse.msg
                });
            } else {
                return res.status(500).json({
                    success: false,
                    message: 'Unexpected error during access verification'
                });
            }

        } catch (error) {
            console.error('Error during login:', error);
            return res.status(500).json({ success: false, message: 'Internal Server Error' });
        }
    }

}

module.exports = AuthController;