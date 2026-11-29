const express = require("express")
const app = express()
const path = require("path")

const bcrypt = require("bcryptjs")
const cookieParser = require("cookie-parser")

app.use(express.json())
app.use(cookieParser())

// getting-started.js
const mongoose = require('mongoose');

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

const Teacher = mongoose.model('Teacher', teacherSchema);
const Student = mongoose.model('Student', studentSchema);

app.get("/", function(request, response){
    response.sendFile(path.join(__dirname, "..", "Frontend", "index.html"))
})

app.get("/studentDatabase", function(request, response){
    response.sendFile(path.join(__dirname, "..", "Frontend", "homepage.html"))
})

app.post("/signup", function(request, response){
    let nameInput = request.body.name
    let emailInput = request.body.email
    let passwordInput = request.body.password
    // check for same email in db
    var obj = {
        "name" : nameInput,
        "email" : emailInput,
        "password" : passwordInput
    }
})

app.post("/signin", function(request, response){
    let emailInput = request.body.email
    let passwordInput = request.body.password
    // check for same email in db
    
})

app.get("/read", function(req, res){
    //mongodb find and give
    response.json()
})

app.post("/create", function(req, res){
    let rollInput = request.body.rollNo
    let nameInput = request.body.name    
    let gradeInput = request.body.grade
    let emailInput = request.body.email
    //mongodb create a student
    
})

app.post("/update", function(req, res){
    let rollInput = request.body.rollNo
    let nameInput = request.body.name    
    let gradeInput = request.body.grade
    let emailInput = request.body.email
    //mongodb update a student by their roll number
})

app.post("/delete", function(req, res){
    let rollInput = request.body.rollNo
    //mongodb delete a student by their roll number
})

app.listen(8000, function(){
    console.log("server has started")
})