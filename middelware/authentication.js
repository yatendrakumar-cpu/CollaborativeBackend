var jwt = require('jsonwebtoken');
const {CustomerModel, EmployeeModel} = require('../src/models')
// const generateToken = async (payload) => {
//     try{
//         const token = jwt.sign(payload, process.env.TOKEN_SECRET, {
//              expiresIn: '24h'
//            // expiresIn: '1m'
// //            expiresIn: 60000  

//         });
//         return token;
//     }catch(e){
//         console.log(e)
//         return false
//     }
// }

const generateToken = async (payload) => {
    try {
        // Convert Sequelize instance to plain object if needed
        const user = payload.toJSON ? payload.toJSON() : payload;

        // Pick only required fields for JWT
        const tokenPayload = {
            id: user.id,
            email: user.email,
           // name:user
            role: user.role // if you have roles
        };

        const token = jwt.sign(tokenPayload, process.env.TOKEN_SECRET, {
            expiresIn: '24h'
        });

        return token;
    } catch (e) {
        console.log('JWT generation error:', e);
        return false;
    }
};

const verifyToken = async (req, res, next) => {
    try{
        const token = req.headers['authorization'].split(' ')[1];
        const decoded = jwt.verify(token, process.env.TOKEN_SECRET);
        const getEmp = await EmployeeModel.findOne({
            where : {
                id : decoded.id
            }
        })
        if(!getEmp){
            return res.status(403).json({success: false, message: 'Unauthorized access'});
        }
        req.user = decoded
        next();
    }catch(e){
        console.log(e)
        return res.status(403).json({success: false, message: 'Unauthorized access'});
    }
}

const verifyPermission = async (req, res, next) => {
    try {
        return true
    }catch(e){
        console.log(e)
        return false
    }
}

module.exports = {generateToken, verifyToken}