const mongoose = require('mongoose');


const resultSchema = new mongoose.Schema({
    studentId:{
        type:String,
        required:[true,"Please Enter Student ID"],
    },
    studentName:{
        type:String,
        required:[true,"Please Enter Student Name"],
    },
    studentFatherName:{
        type:String,
        required:[true,"Please Enter Student Name"],
    },
    subject1Name:{
        type:String,
    },
    subject1Grade:{
        type:String,
    },
    subject1status:{
        type:Number,
    },
    subject2Name:{
        type:String,
    },
    subject2Grade:{
        type:String,
    },
    subject2status:{
        type:Number,
    },
    subject3Name:{
        type:String,
    },
    subject3Grade:{
        type:String,
    },
    subject3status:{
        type:Number,
    },
    subject4Name:{
        type:String,
    },
    subject4Grade:{
        type:String,
    },
    subject4status:{
        type:Number,
    },
    subject5Name:{
        type:String,
    },
    subject5Grade:{
        type:String,
    },
    subject5status:{
        type:Number,
    },
    teacherFeedback:{
        type:String,
    },
    activityNo:{
        type:Number,
    },
    user:{
        type:mongoose.Schema.ObjectId,
        ref: "User",
        required: true,
     },
     institute:{
        type:String,
        required:[true,"Please Enter Your Institute Name"]
    },
    activityName:{
        type:String,
        required:[true,"Please Enter Your Activity Name"]
    },
    createdAt:{
        type: Date,
        default: Date.now(),
    }
})

module.exports = mongoose.model("Result",resultSchema);
