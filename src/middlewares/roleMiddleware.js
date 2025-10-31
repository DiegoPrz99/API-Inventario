module.exports = function(requiredRole) {
    return (req, res, next) => {
        if (!req.user) return res.status(401).json({ message: 'No hay ningún usuario en la solicitud' });
        if (req.user.role !== requiredRole) return res.status(403).json({ message: 'Prohibido - Rol insuficiente' });
        next();
    };
};