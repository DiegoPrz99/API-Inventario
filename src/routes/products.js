const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/productController');
const auth = require('../middlewares/authMiddleware');
const role = require('../middlewares/roleMiddleware');

/**
 * @api {get} /api/products Listar todos los productos
 * @apiName ListProducts
 * @apiGroup Products
 * @apiHeader {String} Authorization Token JWT del usuario.
 *
 * @apiSuccess {Object[]} products Lista de productos.
 * @apiSuccess {Number} products.id ID del producto.
 * @apiSuccess {String} products.batchNumber Número de lote.
 * @apiSuccess {String} products.name Nombre del producto.
 * @apiSuccess {Number} products.price Precio del producto.
 * @apiSuccess {Number} products.quantity Cantidad disponible.
 * @apiSuccess {Date} products.entryDate Fecha de ingreso.
 */
router.get('/', auth, ctrl.list);

/**
 * @api {post} /api/products Crear un nuevo producto
 * @apiName CreateProduct
 * @apiGroup Products
 * @apiPermission ADMIN
 *
 * @apiHeader {String} Authorization Token JWT del administrador.
 *
 * @apiBody {String} batchNumber Número de lote.
 * @apiBody {String} name Nombre del producto.
 * @apiBody {Number} price Precio.
 * @apiBody {Number} quantity Cantidad disponible.
 * @apiBody {Date} entryDate Fecha de ingreso (YYYY-MM-DD).
 *
 * @apiSuccess {Object} product Producto creado.
 * @apiError MissingFields Faltan campos obligatorios.
 * @apiError Unauthorized Acceso no autorizado.
 */
router.post('/', auth, role('ADMIN'), ctrl.create);

/**
 * @api {get} /api/products/:id Obtener producto por ID
 * @apiName GetProduct
 * @apiGroup Products
 * @apiHeader {String} Authorization Token JWT del usuario.
 *
 * @apiParam {Number} id ID del producto.
 * @apiSuccess {Object} product Detalle del producto.
 * @apiError NotFound Producto no encontrado.
 */
router.get('/:id', auth, ctrl.get);

/**
 * @api {put} /api/products/:id Actualizar producto
 * @apiName UpdateProduct
 * @apiGroup Products
 * @apiPermission ADMIN
 *
 * @apiHeader {String} Authorization Token JWT del administrador.
 *
 * @apiParam {Number} id ID del producto.
 * @apiBody {String} [name] Nombre del producto.
 * @apiBody {Number} [price] Precio del producto.
 * @apiBody {Number} [quantity] Cantidad disponible.
 * @apiBody {Date} [entryDate] Fecha de ingreso.
 *
 * @apiSuccess {Object} product Producto actualizado.
 * @apiError NotFound Producto no encontrado.
 * @apiError Unauthorized Acceso no autorizado.
 */
router.put('/:id', auth, role('ADMIN'), ctrl.update);

/**
 * @api {delete} /api/products/:id Eliminar producto
 * @apiName DeleteProduct
 * @apiGroup Products
 * @apiPermission ADMIN
 *
 * @apiHeader {String} Authorization Token JWT del administrador.
 *
 * @apiParam {Number} id ID del producto.
 * @apiSuccess {String} message Mensaje de confirmación.
 * @apiError NotFound Producto no encontrado.
 * @apiError Unauthorized Acceso no autorizado.
 */
router.delete('/:id', auth, role('ADMIN'), ctrl.remove);

module.exports = router;
