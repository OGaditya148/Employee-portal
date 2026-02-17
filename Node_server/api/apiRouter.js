const express = require("express");
const router = express.Router();

let Employee = [
    {
        id:"_009",
        first_name:"Aditya",
        last_name:"Agarwal",
        email:"agarwaladitya9634@gmail.com",
        gender:"Male",
        age:20,
        ip_address:"127.0.0.1"
    },
    {
        id:"_046",
        first_name:"Dev",
        last_name:"Hooda",
        email:"hoodadev@gmail.com",
        gender:"Male",
        age:22,
        ip_address:"127.22.2.1"
    },
     {
        id:"_052",
        first_name:"Divyansh",
        last_name:"Flodiya",
        email:"flodiyadivyansh7660@gmail.com",
        gender:"Male",
        age:21,
        ip_address:"437.5.33.1"
    },
     {
        id:"_057",
        first_name:"Gaurav",
        last_name:"Singh",
        email:"singhgaurav7324@gmail.com",
        gender:"Male",
        age:22,
        ip_address:"824.43.0.8"
    }

];

function generateRandom3DigitNumber() {
  const min = 100;
  const max = 999;
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
const randomId = generateRandom3DigitNumber();


// GET Request

router.get("/employees",(request,response)=>{
    response.json(Employee);
    console.log(`GET Request Recieved at ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`);
});

// POST Request

router.post("/employees",(request,response)=>{
    let add_employee = {
        id:`_${randomId}`,
        first_name:request.body.first_name,
        last_name:request.body.last_name,
        email:request.body.email,
        gender:request.body.gender,
        age:request.body.age,
        ip_address:request.body.ip_address
    };
    Employee.push(add_employee);
    console.log(`POST Request Recieved at ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`);
    response.json("New Employee Added Successfully!...");
});

// PUT Request

router.put("/employees/:id",(request,response)=>{
    let Empid = request.params.id;
    let updateEmployee = {
        id:Empid,
        first_name:request.body.first_name,
        last_name:request.body.last_name,
        email:request.body.email,
        gender:request.body.gender,
        age:request.body.age,
        ip_address:request.body.ip_address
    };
    let existEmployee = Employee.find((Employee)=>{
        return Employee.id === Empid;
    });
    Employee.splice(Employee.indexOf(existEmployee),1,updateEmployee);
    console.log(`PUT Request Recieved at ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`);
    response.json("Employee's Details Updated Successfully!...");
});

// DELETE Request

router.delete("/employees/:id",(request,response)=>{
    let Empid = request.params.id;
    Employee = Employee.filter((Employee)=>{
        return Employee.id!==Empid;
    });
    console.log(`DELETE Request Recieved at ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`);
    response.json("Employee Removed Successfully!..");
});

module.exports = router;


