const express = require('express');
const router = express.Router();

//IMPORTATION DU CONTROLLER
const tweetController = require('../controllers/tweet.controller');

router.get('/all', tweetController.getAll);
router.post('/add', tweetController.postTweet);
router.get('/:id', tweetController.getTweetById);
router.delete('/:id', tweetController.deleteTweet);
router.put('/:id', tweetController.updateTweet);
router.get('/:id/comments', tweetController.getComment);
router.get('/asc/like', tweetController.ascTweet);
router.post('/retweet/:id', tweetController.reTweet);

module.exports = router;