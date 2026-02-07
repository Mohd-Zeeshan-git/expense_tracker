import jwt from 'jsonwebtoken'

export const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' })

// import jwt from 'jsonwebtoken'

// export const generateToken = (userId) => {
//   return jwt.sign(
//     { id: userId },
//     process.env.JWT_SECRET,
//     { expiresIn: '7d' }
//   )
// }
