// User Model - Stores user information
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

// Define User Schema (structure of user data in database)
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'], // Name must be provided
    trim: true // Remove extra spaces
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true, // Email must be unique (no duplicates)
    lowercase: true, // Convert to lowercase
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters']
  }
}, {
  timestamps: true // Automatically add createdAt and updatedAt fields
});

// Before saving user, hash the password for security
userSchema.pre('save', async function(next) {
  // Only hash password if it's new or modified
  if (!this.isModified('password')) {
    return next();
  }
  
  // Hash password with bcrypt (10 rounds)
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Method to compare password (for login)
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Create and export User model
const User = mongoose.model('User', userSchema);

export default User;
