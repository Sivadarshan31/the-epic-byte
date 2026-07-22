const express = require('express');
const router = express.Router();
const healthRoutes = require('./healthRoutes');
const authRoutes = require('./authRoutes');
const opportunityRoutes = require('./opportunityRoutes');
const aiRoutes = require('./aiRoutes');
const bookmarkRoutes = require('./bookmarkRoutes');
const notificationRoutes = require('./notificationRoutes');
const shareRoutes = require('./shareRoutes');

// Mount Sub-routers under /api/
router.use('/', healthRoutes);
router.use('/auth', authRoutes);
router.use('/opportunities', opportunityRoutes);
router.use('/ai', aiRoutes);
router.use('/bookmarks', bookmarkRoutes);
router.use('/notifications', notificationRoutes);
router.use('/share', shareRoutes);

module.exports = router;
