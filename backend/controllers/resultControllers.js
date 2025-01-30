const catchAsyncErrors = require('../middlewares/catchAsyncErrors');
const Result = require('../models/resultModel');
const ErrorHandler = require('../utils/errorhandler');
const cloudinary = require("cloudinary");

// create result  -- Teacher
exports.createResult =  catchAsyncErrors(async (req,res,next) => {

    

    const result = await Result.create({
        user:req.user.id,
        studentId:req.body.studentId,
        studentName:req.body.studentName,
        studentFatherName:req.body.studentFatherName,
        subject1Name:req.body.subject1Name,
        subject1Grade:req.body.subject1Grade,
        subject1status:req.body.subject1status,
        subject2Name:req.body.subject2Name,
        subject2Grade:req.body.subject2Grade,
        subject2status:req.body.subject2status,
        subject3Name:req.body.subject3Name,
        subject3Grade:req.body.subject3Grade,
        subject3status:req.body.subject3status,
        subject4Name:req.body.subject4Name,
        subject4Grade:req.body.subject4Grade,
        subject4status:req.body.subject4status,
        subject5Name:req.body.subject5Name,
        subject5Grade:req.body.subject5Grade,
        subject5status:req.body.subject5status,
        teacherFeedback:req.body.teacherFeedback,
        activityNo:req.body.activityNo,
        institute:req.user.institute,
        activityName:req.body.activityName,
    });


    res.status(201).json({
        success: true,
        result
    });
})

// get all results  
    exports.getAllResults = catchAsyncErrors(async (req,res,next) => {
        const results = await Result.find();
        res.status(200).json({
            success: true,
             results
        });
    })

// Get Single Result Details
    exports.getResultDetails = catchAsyncErrors(async (req,res,next) => {
        const result = await Result.findById(req.params.id);
        if (!result) {
            return next(new ErrorHandler(`Result not found with this id: ${req.params.id}`, 400));
        }
        res.status(200).json({
            success: true,
             result
        });
    }) 


/// Update Result  -- Teacher
exports.updateResult = catchAsyncErrors(async (req, res , next) => {
    let result = await Result.findById(req.params.id);
    if (!result) {
        return next(new ErrorHandler(`Result not found with this id: ${req.params.id}`, 400));
    }

      
      
    result = await Result.findByIdAndUpdate(req.params.id, req.body,{
        new: true,
        runValidators: true,
        useFindAndModify: false
    })

    res.status(200).json({
        success: true,
        data: result
    });
})    

// Delete Result  -- Teacher
    exports.deleteResult = catchAsyncErrors(async (req, res, next) => {
        let result = await Result.findById(req.params.id);
        if (!result) {
            return next(new ErrorHandler(`Result not found with this id: ${req.params.id}`, 400));
        }

           
        await result.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Result deleted successfully'
        });
    })



    /// Students Get Their  Activities Results 
exports.getStudentAllResults =  catchAsyncErrors(async (req,res,next) => {
  const results = await Result.find({ studentId: req.user.id });

  if (!results) {
    return next(new ErrorHandler(`Your Student not found` , 400))
  }

  res.status(200).json({
    success: true,
    results
  });
});


// Get My Students Results -- Teacher
exports.getMyStudentResults = catchAsyncErrors(async (req,res,next) => {

  const results = await Result.find({user: req.user.id});

  res.status(200).json({
    success: true,
    results
  });
})


// Get All Results of School  -- Admin
    exports.getAllSchoolResults = catchAsyncErrors(async (req,res,next) => {
        const results = await Result.find({ institute: req.user.institute });

        if (!results) {
            return next(new ErrorHandler(`Results not found`, 400));
        }

        res.status(200).json({
            success: true,
             results
        });
    })