const mongoose = require('mongoose');

const TweetSchema = mongoose.Schema(
    {
        name: {
            type : String,
            required : true,
            unique: true
        },
        content: {
            type: String,
            require: true
        },
        categorie: {
            type: String,
            require: true
        },
        like: {
            type: String,
            require: true
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            require: true
        },
        picture: {
            img: {type: String},
            img1: {type: String}
        },
        status: {
            type: Boolean,
            require: true
        }
    },
    {timestamps: true}
);

module.exports = mongoose.model('Tweet', TweetSchema);