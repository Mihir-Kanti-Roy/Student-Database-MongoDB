const express = require("express")
const app = express()
const path = require("path")

const bcrypt = require("bcryptjs")
const cookieParser = require("cookie-parser")

app.use(express.json())
app.use(cookieParser())

// getting-started.js
const mongoose = require('mongoose');
const { request } = require("http")

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/studentDatabase');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

const teacherSchema = new mongoose.Schema({ 
  name: String,
  email: String,
  password: String
});

const studentSchema = new mongoose.Schema({ 
  assignedTeacher: String,
  rollNo: Number,
  name: String,
  email: String,
  grade: String
});

const TeacherModel = mongoose.model('Teacher', teacherSchema);
const StudentModel = mongoose.model('Student', studentSchema);

app.get("/", function(request, response){
    response.sendFile(path.join(__dirname, "..", "Frontend", "index.html"))
})

app.get("/error", function(request, response){
    response.sendFile(path.join(__dirname, "..", "Frontend", "error.html"))
})

app.get("/studentDatabase",
    // async function(request, response){
    // let emailInput = request.body.email
    // let passwordInput = request.body.password
    // // check for same email in db
    // var userExisting = await TeacherModel.find({"email":emailInput, "password":passwordInput})
    //     if(userExisting != ""){
    //         next()
    //     }
    //     else{
    //         response.sendFile(path.join(__dirname, "..", "Frontend", "error.html"))
    //     }
    // },
    
    function(request, response){
        response.sendFile(path.join(__dirname, "..", "Frontend", "homepage.html"))
    })

app.post("/signup", async function(request, response){
    let nameInput = request.body.name
    let emailInput = request.body.email
    let passwordInput = request.body.password
    // check for same email in db
    
    var obj = {
        "name" : nameInput,
        "email" : emailInput,
        "password" : passwordInput
    }
    var teacher = new TeacherModel(obj);
    var emailExisting = await TeacherModel.find({"email":emailInput})

    if(emailExisting != []){
        await teacher.save()
        response.send("Teacher saved")
    }
    else{
        response.send("Teacher already exists")
    }
    //show homepage after this
})

app.post("/signin", async function(request, response, next){
    let emailInput = request.body.email
    let passwordInput = request.body.password
    // check for same email in db
    var userExisting = await TeacherModel.find({"email":emailInput, "password":passwordInput})
    console.log(userExisting)
        if(userExisting != []){
            next()
        }
        else{
            response.send("Email or password did not match")
        }
    },
    function(request, response){
        response.send("Signed in successfully")
    }
)

app.get("/read", async function(req, res){
    //mongodb find and give
    var studentsObj = await StudentModel.find()
    response.json(studentsObj)
})

app.post("/saveStudent", async function(req, res){
    let rollInput = request.body.rollNo
    let nameInput = request.body.name    
    let gradeInput = request.body.grade
    let emailInput = request.body.email
    let teacherAssigned = request.body.teacherAssigned
    //mongodb create a student
    var obj = {
        "roll" : rollInput,
        "name" : nameInput,
        "grade" : gradeInput,
        "email" : emailInput,
        "teacherAssigned" : teacherAssigned
    }
    var student = new StudentModel(obj);
    var rollExisting = await StudentModel.find({"roll":rollInput})
    console.log(rollExisting)
    if(rollExisting != []){
        await student.save()
        response.send("Student saved")
    }
    else{
        response.send("Student already exists")
    }
})

app.post("/update", async function(req, res){
    let rollInput = request.body.rollNo
    let nameInput = request.body.name    
    let gradeInput = request.body.grade
    let emailInput = request.body.email
    //mongodb update a student by their roll number
    await StudentModel.findOneAndUpdate({roll : rollInput},{name : nameInput, grade : gradeInput, email : emailInput})
    response.send("Student updated")
})

app.post("/delete", async function(req, res){
    let rollInput = request.body.rollNo
    var studentToDelete = StudentModel.findById({"roll":rollInput})
    await studentToDelete.deleteOne()
    //mongodb delete a student by their roll number
})

app.listen(8000, function(){
    console.log("server has started")
})