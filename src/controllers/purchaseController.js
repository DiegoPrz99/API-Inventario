const db = require('../models');
const { sequelize } = db;

// Crear compra (cliente)
exports.create = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const { items } = req.body; // [{ productId, quantity }]
    if (!items || !Array.isArray(items) || items.length === 0)
      return res.status(400).json({ message: 'No items' });

    let total = 0;
    const createdItems = [];

    for (const it of items) {
      const product = await db.Product.findByPk(it.productId, {
        lock: t.LOCK.UPDATE,
        transaction: t
      });
      if (!product) {
        await t.rollback();
        return res.status(404).json({ message: `Product ${it.productId} not found` });
      }

      if (product.quantity < it.quantity) {
        await t.rollback();
        return res.status(400).json({
          message: `Insufficient quantity for ${product.name}`
        });
      }

      const linePrice = parseFloat(product.price) * it.quantity;
      total += linePrice;
      createdItems.push({ product, quantity: it.quantity, price: product.price });
    }

    const purchase = await db.Purchase.create(
      { userId: req.user.id, total },
      { transaction: t }
    );

    for (const ci of createdItems) {
      await db.PurchaseItem.create(
        {
          purchaseId: purchase.id,
          productId: ci.product.id,
          quantity: ci.quantity,
          price: ci.price
        },
        { transaction: t }
      );

      ci.product.quantity -= ci.quantity;
      await ci.product.save({ transaction: t });
    }

    await t.commit();

    const invoice = await db.Purchase.findByPk(purchase.id, {
      include: [
        { model: db.PurchaseItem, as: 'items', include: [db.Product] },
        db.User
      ]
    });

    res.status(201).json(invoice);
  } catch (err) {
    await t.rollback();
    next(err);
  }
};

// Obtener factura
exports.get = async (req, res, next) => {
  try {
    const purchase = await db.Purchase.findByPk(req.params.id, {
      include: [
        { model: db.PurchaseItem, as: 'items', include: [db.Product] },
        db.User
      ]
    });

    if (!purchase) return res.status(404).json({ message: `Factura con id: ${req.params.id} No encontrada` });
    if (req.user.role === 'CLIENT' && purchase.userId !== req.user.id)
      return res.status(403).json({ message: 'Forbidden' });

    res.json(purchase);
  } catch (err) {
    next(err);
  }
};

// Historial de cliente
exports.history = async (req, res, next) => {
  try {
    const purchases = await db.Purchase.findAll({
      where: { userId: req.user.id },
      include: [{ model: db.PurchaseItem, as: 'items', include: [db.Product] }],
      order: [['date', 'DESC']]
    });

    res.json(purchases);
  } catch (err) {
    next(err);
  }
};

// Admin lista todas las compras
exports.adminList = async (req, res, next) => {
  try {
    const purchases = await db.Purchase.findAll({
      include: [{ model: db.PurchaseItem, as: 'items', include: [db.Product] }, db.User],
      order: [['date', 'DESC']]
    });
    res.json(purchases);
  } catch (err) {
    next(err);
  }
};
