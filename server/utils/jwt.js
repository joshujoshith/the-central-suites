// JWT helper - signs and verifies tokens.
import jwt from 'jsonwebtoken'
import env from '../config/env.js'

// Sign a token for a user. The token carries the user id and role.
export function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  })
}

// Verify a token and return its payload. Throws if invalid/expired.
export function verifyToken(token) {
  return jwt.verify(token, env.jwtSecret)
}
