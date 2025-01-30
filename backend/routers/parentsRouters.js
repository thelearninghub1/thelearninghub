const express = require('express');
const { getChildernData, getChildernResults } = require('../controllers/parentsControllers');
const { isAuthenticatedUser, authorizeRole } = require('../middlewares/authentications');
const router = express.Router();


// Import all routers
router.route('/children-profiles').get(isAuthenticatedUser,authorizeRole('parent'),getChildernData);

router.route('/children-results').get(isAuthenticatedUser,authorizeRole('parent'),getChildernResults);

module.exports = router;