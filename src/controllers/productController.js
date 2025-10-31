const db = require('../models');

// Listar productos
exports.list = async (req, res, next) => {
  try {
    const products = await db.Product.findAll();
    res.json(products);
  } catch (err) {
    next(err);
  }
};

// Crear producto
exports.create = async (req, res, next) => {
  try {
    const { batchNumber, name, price, quantity, entryDate } = req.body;

    const requiredFields = { batchNumber, name, price, quantity, entryDate };
    const missingFields = [];

    for (const [key, value] of Object.entries(requiredFields)) {
      if (value === undefined || value === null || value === '')
        missingFields.push(key);
    }

    if (missingFields.length > 0) {
      return res.status(400).json({
        message: `Faltan los siguientes campos obligatorios: ${missingFields.join(', ')}`
      });
    }

    if (isNaN(price) || price <= 0)
      return res.status(400).json({ message: 'El precio debe ser un número mayor a 0.' });

    if (!Number.isInteger(quantity) || quantity < 0)
      return res.status(400).json({ message: 'La cantidad debe ser un número entero mayor o igual a 0.' });

    const product = await db.Product.create({
      batchNumber,
      name,
      price,
      quantity,
      entryDate
    });

    res.status(201).json({
      message: 'Producto creado exitosamente.',
      data: product
    });
  } catch (err) {
    next(err);
  }
};

// Obtener producto
exports.get = async (req, res, next) => {
  try {
    const product = await db.Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: `Producto con id: ${req.params.id} No encontrado` });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

// Actualizar producto
exports.update = async (req, res, next) => {
  try {
    const product = await db.Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: `Producto con id: ${req.params.id} No encontrado` });

    const { batchNumber, name, price, quantity, entryDate } = req.body;
    await product.update({ batchNumber, name, price, quantity, entryDate });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

// Eliminar producto
exports.remove = async (req, res, next) => {
  try {
    const product = await db.Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: `Producto con id: ${req.params.id} No encontrado` });

    await product.destroy();
    res.json({ message: 'Producto Eliminado exitosamente' });
  } catch (err) {
    next(err);
  }
};
