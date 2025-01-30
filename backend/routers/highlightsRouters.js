const express = require('express');
const { createHighlights, getAllHighlights, getSingleHighlight, updateHighlights, deleteHighlights, getMyHighlights, superCreateHighlights, schoolGetAllHighlights } = require('../controllers/highlightsControllers');
const { isAuthenticatedUser, authorizeRole } = require('../middlewares/authentications');
const router = express.Router();

//  Admin & Teacher Routers
router.route('/highlight/create').post(isAuthenticatedUser,createHighlights);

router.route('/me/highlights').get(isAuthenticatedUser,getMyHighlights);

router.route('/admin/highlights').get(isAuthenticatedUser,schoolGetAllHighlights);

router.route('/highlight/:id').get(isAuthenticatedUser,getSingleHighlight).put(isAuthenticatedUser,updateHighlights).delete(isAuthenticatedUser,deleteHighlights);

// Super Admin Routers
router.route('/super/highlight/create').post(isAuthenticatedUser,authorizeRole("super"),superCreateHighlights);
router.route('/highlights').get(isAuthenticatedUser,getAllHighlights);



module.exports = router;