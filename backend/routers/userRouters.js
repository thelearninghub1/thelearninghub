const express = require('express');
const {  registerUser, loginUser, logoutUser, forgotPassword, resetPassword, updatePassword, getLoginUserDetails, getAllUsers, deleteUser, updateUserRole, getUserDetails, getMySchoolsMembers, getAllClassMembers } = require('../controllers/userControllers');
const { isAuthenticatedUser, authorizeRole, superAdmin } = require('../middlewares/authentications');
const router = express.Router();


router.route('/user/register').post(registerUser)

router.route("/user/login").post(loginUser);


router.route("/user/logout").get(logoutUser);

router.route("/password/forgot").post(forgotPassword);

router.route("/password/reset/:token").put(resetPassword);

router.route("/password/update").put(isAuthenticatedUser,updatePassword);

router.route('/user/me').get(isAuthenticatedUser,getLoginUserDetails);

// ----- Admin routes -------------------------------- //

router.route('/admin/users').get(isAuthenticatedUser, authorizeRole("admin"),getMySchoolsMembers);
router.route('/admin/user/:id').get(isAuthenticatedUser,authorizeRole("admin"),getUserDetails).delete(isAuthenticatedUser, authorizeRole("admin"),deleteUser).put(isAuthenticatedUser,authorizeRole("admin"),updateUserRole);


// --- Super Admin --- //
router.route('/super/users').get(isAuthenticatedUser, superAdmin("super"),getAllUsers);


router.route('/super/user/:id').get(isAuthenticatedUser,superAdmin("super"),getUserDetails).delete(isAuthenticatedUser, superAdmin("super"),deleteUser).put(isAuthenticatedUser,superAdmin("super"),updateUserRole);

// ---  Teacher --- //
router.route('/teacher/users').get(isAuthenticatedUser, superAdmin("teacher"),getAllClassMembers);


module.exports = router;