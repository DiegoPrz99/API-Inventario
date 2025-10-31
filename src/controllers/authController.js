const db = require('../models');
const jwt = require('jsonwebtoken');
const config = require('../config/config');

// Registro
exports.register = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;
    
        // Validación de campos requeridos con mensajes específicos
        const missingFields = [];
        if (!name) missingFields.push("nombre");
        if (!email) missingFields.push("correo electrónico");
        if (!password) missingFields.push("contraseña");
    
        if (missingFields.length > 0) {
            return res.status(400).json({
                message: `Faltan los siguientes campos obligatorios: ${missingFields.join(", ")}`
            });
        }
    
        // Validar formato de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: "El correo electrónico no tiene un formato válido." });
        }
    
        // Validar longitud de contraseña
        if (password.length < 6) {
            return res.status(400).json({ message: "La contraseña debe tener al menos 6 caracteres." });
        }
    
        // Validar si el correo ya existe
        const exists = await db.User.findOne({ where: { email } });
        if (exists) {
            return res.status(400).json({ message: "El correo electrónico ya está en uso." });
        }
    
        // Crear usuario
        const user = await db.User.create({
            name,
            email,
            password,
            role: role === "ADMIN" ? "ADMIN" : "CLIENT"
        });
    
        // Generar token
        const token = jwt.sign({ id: user.id }, config.jwt.secret, {
            expiresIn: config.jwt.expiresIn
        });
    
        // Respuesta de éxito
        res.status(201).json({
            message: "Usuario registrado exitosamente.",
            token,
            user: { id: user.id, name: user.name, email: user.email, role: user.role }
        });
        } catch (err) {
        next(err);
        }
};


// Login con validaciones detalladas
exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
    
        // Validar campos faltantes
        const missingFields = [];
        if (!email) missingFields.push('email');
        if (!password) missingFields.push('password');
    
        if (missingFields.length > 0) {
            return res.status(400).json({
            message: `Faltan los siguientes campos obligatorios: ${missingFields.join(', ')}`
            });
        }
    
        // Buscar usuario
        const user = await db.User.findOne({ where: { email } });
        if (!user) {
            return res.status(400).json({ message: 'Credenciales inválidas: el usuario no existe.' });
        }
    
        // Validar contraseña
        const valid = await user.validatePassword(password);
        if (!valid) {
            return res.status(400).json({ message: 'Credenciales inválidas: contraseña incorrecta.' });
        }
    
        // Generar token
        const token = jwt.sign({ id: user.id }, config.jwt.secret, {
            expiresIn: config.jwt.expiresIn
        });
    
        return res.json({
            message: 'Inicio de sesión exitoso.',
            token,
            user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
            }
        });
        } catch (err) {
        next(err);
    }
};

