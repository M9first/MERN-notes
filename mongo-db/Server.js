const mongoose = require("mongoose");
//const dns.setServer(["8.8.8.8","8.8.4.4"]);
mongoose.connect("mongodb+srv://mubarakm37188_db_user:mubarak@cluster0.bvgfpxw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
.then(() => {
    console.log("Mongodb Connected");
})
.catch((err) => {
    console.log(err);
});

const Student = require("./model/Student");
async function createStudent(){
    const student = new Student({
        name:"Mubarak",
        age:25,
        course:"MERN"
    });
    const result = await student.save();
    console.log(result);
}

createStudent();


//http://localhost:5000/api/students