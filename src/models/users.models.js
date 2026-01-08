import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true  
  },
  password: {
    type: String,
    required: true
  },
}, { timestamps: true });
userSchema.index({ email: 1 });

userSchema.statics.createUser = async function(data) {
  const user = new this(data);
  return await user.save();
};


const User = mongoose.model('UserModel', userSchema);

export default User;
