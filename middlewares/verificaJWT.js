const jwt = require('jsonwebtoken');

const SEGREDO = process.env.JWT_SECRET || 'segredo_clinica';

// Valida o token enviado no header Authorization.
// Aceita "Bearer <token>" ou apenas "<token>".
function verificaJWT(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ auth: false, message: 'Token não fornecido.' });
  }

  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;

  jwt.verify(token, SEGREDO, (err, decoded) => {
    if (err) {
      return res.status(401).json({ auth: false, message: 'Token inválido ou expirado.' });
    }
    req.pacienteId = decoded.id;
    next();
  });
}

module.exports = { verificaJWT, SEGREDO };
