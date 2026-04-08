const express = require('express');
const Review = require('../models/Review');
const Product = require('../models/Product');
const { generateReviewSummary } = require('../services/aiService');

const router = express.Router();

// @route   GET /api/summary/:productId
// @desc    Generate AI summary for product reviews
// @access  Public
router.get('/:productId', async (req, res) => {
    try {
        const productId = req.params.productId;
        
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        const reviews = await Review.find({ productId });
        
        const aiSummary = await generateReviewSummary(reviews);
        
        res.json(aiSummary);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
