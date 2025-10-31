const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/authController');

/**
 * @api {post} /api/auth/register Registrar un nuevo usuario
 * @apiName RegisterUser
 * @apiGroup Auth
 *
 * @apiBody {String} name Nombre del usuario.
 * @apiBody {String} email Correo electrónico del usuario.
 * @apiBody {String} password Contraseña del usuario.
 * @apiBody {String="ADMIN","CLIENT"} [role=CLIENT] Rol del usuario.
 *
 * @apiSuccess {String} token Token JWT generado.
 * @apiSuccess {Object} user Información del usuario creado.
 * @apiSuccess {Number} user.id ID del usuario.
 * @apiSuccess {String} user.name Nombre.
 * @apiSuccess {String} user.email Correo electrónico.
 * @apiSuccess {String} user.role Rol asignado.
 *
 * @apiError MissingFields Faltan campos obligatorios.
 * @apiError EmailAlreadyInUse El correo ya está registrado.
 */
router.post('/register', ctrl.register);

/**
 * @api {post} /api/auth/login Iniciar sesión
 * @apiName LoginUser
 * @apiGroup Auth
 *
 * @apiBody {String} email Correo electrónico del usuario.
 * @apiBody {String} password Contraseña del usuario.
 *
 * @apiSuccess {String} token Token JWT generado.
 * @apiSuccess {Object} user Información del usuario autenticado.
 * @apiSuccess {Number} user.id ID del usuario.
 * @apiSuccess {String} user.name Nombre del usuario.
 * @apiSuccess {String} user.email Correo electrónico.
 * @apiSuccess {String} user.role Rol asignado.
 *
 * @apiError MissingFields Faltan campos obligatorios.
 * @apiError InvalidCredentials Credenciales inválidas.
 */
router.post('/login', ctrl.login);

module.exports = router;
