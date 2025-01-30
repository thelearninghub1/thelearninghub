const express = require('express');
const { isAuthenticatedUser } = require('../middlewares/authentications');
const { createResult, getAllResults, getResultDetails, updateResult, deleteResult, getStudentAllResults, getMyStudentResults, getAllSchoolResults } = require('../controllers/resultControllers');
const router = express.Router();

router.route('/result/create').post(isAuthenticatedUser,createResult);

router.route('/results').get(isAuthenticatedUser,getAllResults);

router.route('/school/results').get(isAuthenticatedUser,getAllSchoolResults);

router.route('/result').get(isAuthenticatedUser,getStudentAllResults);

router.route('/me/results').get(isAuthenticatedUser,getMyStudentResults);


router.route('/result/:id').get(isAuthenticatedUser,getResultDetails).put(isAuthenticatedUser,updateResult).delete(isAuthenticatedUser,deleteResult);


module.exports = router
