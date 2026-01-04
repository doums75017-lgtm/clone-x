const mongoose = require('mongoose');


const UserSchema = mongoose.Schema(
  {
    prenom: { 
      type: String, 
      required: true 
    },   
	pseudonyme: { 
      type: String, 
      required: true 
    },
    email: { 
      type: String, 
      required: true, 
      unique: true 
    },
    role: {
      type: String,
      enum: ['admin','user'],
      default: 'user'
    },
    password: { 
      type: String, 
      required: true 
    },
  },
  { timestamps: { createdAt: true } }
)

module.exports = mongoose.model('User', UserSchema);