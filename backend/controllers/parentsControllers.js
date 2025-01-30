const catchAsyncErrors = require("../middlewares/catchAsyncErrors");
const User = require("../models/userModel");
const ErrorHandler = require("../utils/errorhandler");
const Result = require('../models/resultModel');


// Get Parents their childern data 
exports.getChildernData = catchAsyncErrors(async (req,res,next) => {
    const parents = await User.find({fatherCnic: req.user.identification});

    if (!parents) {
        return next(new ErrorHandler(`No Childerns found`,400));
    };

    res.status(200).json({
        success: true,
        parents
    })
});


// Get Childern Results Parents 
exports.getChildernResults = catchAsyncErrors(async (req,res,next) => {
    const parents = await Result.find({studentFatherName: req.user.identification});

    if (!parents) {
        return next(new ErrorHandler(`No Results found for your Childerns`,400));
    };
    
    res.status(200).json({
        success: true,
        parents
    })
    
})