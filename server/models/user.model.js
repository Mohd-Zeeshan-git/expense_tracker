import bcrypt from 'bcrypt'
import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  budget: {
    monthly: { type: Number, default: 0 },
    weekly: { type: Number, default: 0 }
  }
}, { timestamps: true })

// Hash password before saving
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return
  this.password = await bcrypt.hash(this.password, 10)
})

export default mongoose.model('User', userSchema)

// import mongoose from 'mongoose'
// import bcrypt from 'bcrypt'

// const userSchema = new mongoose.Schema({
//   name: String,
//   email: { type: String, unique: true },
//   password: String,
//   budget: {
//     monthly: Number,
//     weekly: Number
//   }
// })

// // Hash password before saving to DB to prevent plain-text storage
// userSchema.pre('save', async function () {
//   if (!this.isModified('password')) return
//   this.password = await bcrypt.hash(this.password, 10)
// })

// export default mongoose.model('User', userSchema)
