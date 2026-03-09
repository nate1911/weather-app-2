import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,   // No duplicate emails
  },
  password: {
    type: String,
    required: true,
  },
}, { timestamps: true }); // Adds createdAt / updatedAt

// Prevent model re-creation during hot reload in dev
export default mongoose.models.User || mongoose.model('User', UserSchema);