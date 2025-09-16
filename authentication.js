var jwt = require('jsonwebtoken');
const {CustomerModel, EmployeeModel} = require('../src/models')
const generateToken = async (payload) => {
    try{
        const token = jwt.sign(payload, process.env.TOKEN_SECRET, {
             expiresIn: '24h'
           // expiresIn: '1m'

        });
        return token;
    }catch(e){
        console.log(e)
        return false
    }
}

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

module.exports = {generateToken, verifyToken}