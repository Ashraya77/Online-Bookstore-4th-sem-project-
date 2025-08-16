const mongoose = require("mongoose");

const user = new mongoose.Schema({
    username:{
        type: String,
        required: true,
    },
    email:{
        type: String,
        required: true,
        unique: true,
    },
    password:{
        type: String,
        required: true,
    },
    address:{
        type: String,
        required: true,
    },
    avatar:{
        type: String,
        default: "https://media.istockphoto.com/id/1300845620/vector/user-icon-flat-isolated-on-white-background-user-symbol-vector-illustration.jpg?s=2048x2048&w=is&k=20&c=6hQNACQQjktni8CxSS_QSPqJv2tycskYmpFGzxv3FNs=",
    },
    role:{
        type: String,
        default: "user",
        enum:["user", "admin"],
    },
    favourites:[
        {
        type: mongoose.Types.ObjectId,
        ref:"books",
        },
            ],
    cart:[
        {
        type: mongoose.Types.ObjectId,
        ref:"books",
        },
        ],
    orders:[
        {
        type: mongoose.Types.ObjectId,
        ref:"order",
        },
        ],
    
},{timestamps: true});

module.exports = mongoose.model("user", user)