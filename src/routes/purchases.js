const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/purchaseController');
const auth = require('../middlewares/authMiddleware');
const role = require('../middlewares/roleMiddleware');

/**
 * @api {post} /api/purchases Crear compra
 * @apiName CreatePurchase
 * @apiGroup Purchases
 * @apiPermission CLIENT
 *
 * @apiHeader {String} Authorization Token JWT del cliente.
 *
 * @apiBody {Object[]} items Lista de productos a comprar.
 * @apiBody {Number} items.productId ID del producto.
 * @apiBody {Number} items.quantity Cantidad de unidades.
 *
 * @apiSuccess {Object} purchase Detalle de la compra creada.
 * @apiSuccess {Number} purchase.id ID de la compra.
 * @apiSuccess {Number} purchase.total Precio total.
 * @apiSuccess {Object[]} purchase.items Productos comprados.
 *
 * @apiError MissingFields Faltan campos obligatorios.
 * @apiError InsufficientStock Stock insuficiente para alguno de los productos.
 */
router.post('/', auth, role('CLIENT'), ctrl.create);

/**
 * @api {get} /api/purchases/:id Obtener factura de compra
 * @apiName GetPurchase
 * @apiGroup Purchases
 *
 * @apiHeader {String} Authorization Token JWT del cliente o admin.
 *
 * @apiParam {Number} id ID de la compra.
 * @apiSuccess {Object} purchase Información detallada de la compra.
 * @apiError NotFound Compra no encontrada.
 */
router.get('/:id', auth, ctrl.get);

/**
 * @api {get} /api/purchases Historial de compras del cliente
 * @apiName PurchaseHistory
 * @apiGroup Purchases
 * @apiPermission CLIENT
 *
 * @apiHeader {String} Authorization Token JWT del cliente.
 *
 * @apiSuccess {Object[]} purchases Lista de compras del cliente.
 * @apiSuccess {Number} purchases.id ID de la compra.
 * @apiSuccess {Date} purchases.date Fecha de la compra.
 * @apiSuccess {Number} purchases.total Total de la compra.
 */
router.get('/', auth, role('CLIENT'), ctrl.history);

/**
 * @api {get} /api/purchases/admin/all Ver todas las compras (Admin)
 * @apiName AdminListPurchases
 * @apiGroup Purchases
 * @apiPermission ADMIN
 *
 * @apiHeader {String} Authorization Token JWT del administrador.
 *
 * @apiSuccess {Object[]} purchases Lista completa de compras.
 * @apiSuccess {Number} purchases.id ID de la compra.
 * @apiSuccess {String} purchases.client Nombre o ID del cliente.
 * @apiSuccess {Date} purchases.date Fecha de la compra.
 * @apiSuccess {Number} purchases.total Total de la compra.
 */
router.get('/admin/all', auth, role('ADMIN'), ctrl.adminList);

module.exports = router;
