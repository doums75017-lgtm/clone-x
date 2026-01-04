const createError = require('../middlewares/error');
const Modeltweet = require('../models/tweet.models');

const getAll = async (req, res, next) => {
    try {
        const tweet = await Modeltweet.find()
        res.status(200).json(tweet);   
    } catch (error) {
        next(createError(500, error.message))
    }
}
const postTweet =  async (req, res, next) => {
    try {
        const tweet = await Modeltweet.create(req.body);
        res.status(201).json(tweet); 
    } catch (error) {
        next(createError(error.status || 500, error.message))}
    }
const getTweetById = async (req, res, next) => {
    try {
        const tweet = await Modeltweet.findById(req.params.id);
        if(!tweet) return res.status(404).json('Tweet not found !')
        res.status(200).json(tweet)
    } catch (error) {
        next(createError(500, "failed get all tweets", error.message))
    }
}
const deleteTweet = async (req, res, net) => {
    try {
        const tweet = await Modeltweet.findByIdAndDelete(req.params.id)
        if (!tweet) return res.status(404).json('tweet not found!')
        res.status(200).json('tweet deleted !')     
    } catch (error) {
        next(createError(500, "failed get all tweets", error.message))
    }
}
const updateTweet = async (req, res , next) => {
    try {
        const Tweet = await Modeltweet.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if (!Tweet) return res.status(404).json('tweet not found!')
        res.status(200).json(Tweet)
    } catch (error) {
        next(createError(500, "failed get all tweets", error.message))
    }
}
const getComment = async (req, res, next) => {
    try {
        const tweet = await Modeltweet.findById(req.params.id).populate('comments')
        if (!tweet) return res.status(404).json('tweet not found!')
            res.status(200).json(tweet.comments)
    } catch (error) {
        next(createError(500, "failed get all tweets", error.message))
    }
}
const ascTweet = async (req, res, next) => {
    try {
        const tweet = await Modeltweet.find().sort("like");
        res.status(200).json(tweet);
    } catch (error) {
        next(createError(500, "failed get all tweets", error.message))
    }
}
const reTweet = async (req, res) => {
    try {
        const { tweetId } = req.params; // L'ID du tweet à retweeter
        const userId = req.user.id;    // L'ID de l'utilisateur connecté

        // 1. Vérifier si le tweet original existe
        const originalTweet = await Tweet.findById(tweetId);
        if (!originalTweet) {
            return res.status(404).json("Tweet original introuvable");
        }
        // 2. Créer le nouveau tweet (le retweet)
        const retweet = await Tweet.create({
            content: "", // Souvent vide, sauf si c'est un "Quote Tweet"
            author: userId,
            retweetOf: tweetId // On lie au tweet original
        });
        res.status(201).json(retweet);
    } catch (error) {
        next(createError(error.status || 500, error.message));
    }
}
module.exports = {
    getAll,
    postTweet,
    getTweetById,
    deleteTweet,
    updateTweet,
    getComment,
    ascTweet,
    reTweet
}




