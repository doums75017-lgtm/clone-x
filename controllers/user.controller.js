const ModelUser = require('../models/user.models');
const createError = require('../middlewares/error');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const ENV = require('../config/env');

// Ajout un nouvel utilisateur 
const register = async (req, res) => {
    try {
        
        
        const hashPassword = await bcrypt.hash(req.body.password, 10)
        const user = await ModelUser.create({
            ...req.body,
            password: hashPassword
        });
        res.status(201).json(user)
    } catch (error) {
        res.status(500).json(error.message)
    }
}

const login = async (req, res, next) => {
    try {
       const user = await ModelUser.findOne({email: req.body.email});
       if(!user) return res.status(404).json('l utilisateur n a pas ete trouve...');
       const comparePassword = await bcrypt.compare(
        req.body.password,
        user.password
    );
    if(!comparePassword) res.status(400).json("wrong credentials ! ")
    // Crée un jwt 
    const token = jwt.sign(
        { id: user._id},
        ENV.TOKEN,
        { expiresIn: "24h"}
    );
    const { password, ...others} = user._doc 
    
    res.cookie(
        'access_token',
        token,
        {httpOnly: true}
    )
    .status(200)
    .json(others)

    } catch (error) {
        next(createError(500, error.message))
    }
}

module.exports = {
    register,
    login,
}