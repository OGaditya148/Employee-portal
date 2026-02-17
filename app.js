
const serverUrl = `http://127.0.0.1:3000/api` ;

// GET

window.addEventListener("DOMContentLoaded",function(){
    fetchAllEmp();
});
let fetchAllEmp =()=>{
    let url = `${serverUrl}/employees`;
    axios.get(url).then((response)=>{
        let emp = response.data;
        let empRow = '';
        for(var data of emp){
            empRow += `<tr>
                          <td>${data.id}</td>
                          <td>${data.first_name}</td>
                          <td>${data.last_name}</td>
                          <td>${data.email}</td>
                          <td>${data.gender}</td>
                          <td>${data.age}</td>
                          <td>${data.ip_address}</td>
                          <td>
                             <button type="button" class="btn btn-primary btn-sm edit">Edit</button>
                             <button type="button" class="btn btn-danger btn-sm delete">Delete</button>
                          </td>
                       </tr>`;
        };
        document.getElementById("table-body").innerHTML = empRow;
    }).catch((err)=>{
        console.log(err);
    });
};

// POST

var postbtn = document.getElementById("add-form");
postbtn.addEventListener('submit',function(e){
    e.preventDefault();
    // $('#add-emp-modal').modal('hide');
    let isValid = validForm();
    if(isValid){
        let employee = {
           first_name:document.getElementById("add-fname").value,
           last_name:document.getElementById("add-lname").value,
           email:document.getElementById("add-email").value,
           gender:document.getElementById("add-g").value,
           age:document.getElementById("add-age").value,
           ip_address:document.getElementById("add-ip").value,
        };
        let url = `${serverUrl}/employees`;
        axios.post(url,employee).then((response)=>{
          let newEmp = response.data;
          alert(JSON.stringify(newEmp));
          $('#add-emp-modal').modal('hide');
          fetchAllEmp();
          clearAllData();
        }).catch((err)=>{
        console.log(err);
       });
    };
});

let validForm=()=>{
    let isfnameValid = validateFirstName();
    let islnameValid= validateLastName();
    let isEmailValid = validateEmail();
    let isAgeValid = validateAge();
    let isIpValid = validateIP();

    return isfnameValid && islnameValid && isEmailValid && isAgeValid && isIpValid;
}
// Validate First Name
let validateFirstName=()=>{
    let input = document.getElementById('add-fname');
    let inputFeedback = document.getElementById("fname-feed");
    let regExp = /^[a-zA-Z]{2,10}$/;
    if(regExp.test(input.value)){
        makeValid(input,inputFeedback);
        return true;
    }
    else{
        makeInvalid(input,inputFeedback);
        return false;
    }
};

// Validate Last Name
let validateLastName=()=>{
    let input = document.getElementById('add-lname');
    let inputFeedback = document.getElementById("lname-feed");
    let regExp = /^[a-zA-Z]{2,10}$/;
    if(regExp.test(input.value)){
        makeValid(input,inputFeedback);
        return true;
    }
    else{
        makeInvalid(input,inputFeedback);
        return false;
    }
};

// Validate Email
let validateEmail=()=>{
    let input = document.getElementById('add-email');
    let inputFeedback = document.getElementById("email-feed");
    let regExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(regExp.test(input.value)){
        makeValid(input,inputFeedback);
        return true;
    }
    else{
        makeInvalid(input,inputFeedback);
        return false;
    }
};


// Validate Age
let validateAge=()=>{
    let input = document.getElementById('add-age');
    let inputFeedback = document.getElementById("age-feed");
    let regExp = /^[0-9]{1,2}$/;
    if(regExp.test(input.value)){
        makeValid(input,inputFeedback);
        return true;
    }
    else{
        makeInvalid(input,inputFeedback);
        return false;
    }
};

// Validate IP
let validateIP=()=>{
    let input = document.getElementById('add-ip');
    let inputFeedback = document.getElementById("ip-feed");
    let regExp = /^^(((?!25?[6-9])[12]\d|[1-9])?\d\.?\b){4}$/;
    if(regExp.test(input.value)){
        makeValid(input,inputFeedback);
        return true;
    }
    else{
        makeInvalid(input,inputFeedback);
        return false;
    }
};


let makeValid =(input,inputFeedback)=>{
    input.classList.add('is-valid');
    input.classList.remove('is-invalid')
    inputFeedback.classList.add('text-success');
    inputFeedback.classList.remove('text-danger')
    inputFeedback.innerText = "Looks Good!.."
}

let makeInvalid =(input,inputFeedback)=>{
    input.classList.remove('is-valid');
    input.classList.add('is-invalid');
    inputFeedback.classList.remove('text-success');
    inputFeedback.classList.add('text-danger');
    inputFeedback.innerText = "Please Enter Valid Details!.."
}

let clearAllData=()=>{
    document.getElementById("add-fname").value='',
    document.getElementById("add-lname").value='',
    document.getElementById("add-email").value='',
    document.getElementById("add-g").value='',
    document.getElementById("add-age").value='',
    document.getElementById("add-ip").value=''
};

// UPDATE AND DELETE
let tableBody = document.getElementById("table-body");
tableBody.addEventListener('click',function(e){
    let targetElement = e.target;
    if(targetElement.classList.contains('delete')){
        let selectId = targetElement.parentElement.parentElement.firstElementChild.innerHTML;
        let url = `${serverUrl}/employees/${selectId}`;
        axios.delete(url).then((response)=>{
            let data = response.data;
            alert(JSON.stringify(data));
            fetchAllEmp();
        }).catch((err)=>{
            console.log(err);
        });
    };
    // UPDATE
    if(targetElement.classList.contains('edit')){
        let selectId = targetElement.parentElement.parentElement.firstElementChild.innerHTML;
        let url = `${serverUrl}/employees`;
        axios.get(url).then((response)=>{
            let employee = response.data;
            let selectEmp = employee.find((employee)=>{
                return employee.id === selectId.trim();
            });
            updateModal(selectEmp);
        }).catch((err)=>{
            console.log(err);
        });
        
    };

});

let updateModal = (selectEmp)=>{
        document.getElementById("edit-id").value = selectEmp.id;
        document.getElementById("edit-fname").value = selectEmp.first_name;
        document.getElementById("edit-lname").value = selectEmp.last_name;
        document.getElementById("edit-email").value = selectEmp.email;
        document.getElementById("edit-g").value = selectEmp.gender;
        document.getElementById("edit-age").value = selectEmp.age;
        document.getElementById("edit-ip").value=selectEmp.ip_address;
        $('#edit-emp-modal').modal('show');
};

let updateEMP = document.getElementById("edit-form");
updateEMP.addEventListener("submit",function(e){
    let employee_id = document.getElementById("edit-id").value.trim();
    e.preventDefault();
    let isValidate = validateForm();
    if(isValidate){
        let employee = {
           first_name:document.getElementById("edit-fname").value,
           last_name:document.getElementById("edit-lname").value,
           email:document.getElementById("edit-email").value,
           gender:document.getElementById("edit-g").value,
           age:document.getElementById("edit-age").value,
           ip_address:document.getElementById("edit-ip").value,
        };
        let url = `${serverUrl}/employees/${employee_id}`;
        axios.put(url,employee).then((response)=>{
          let newEmp = response.data;
          alert(JSON.stringify(newEmp));
          $('#edit-emp-modal').modal('hide');
          fetchAllEmp();
        }).catch((err)=>{
        console.log(err);
       });
    };
});


let validateForm=()=>{
    let isEditfnameValid = validateEditFirstName();
    let isEditlnameValid= validateEditLastName();
    let isEditEmailValid = validateEditEmail();
    let isEditAgeValid = validateEditAge();
    let isEditIpValid = validateEditIP();

    return isEditfnameValid && isEditlnameValid && isEditEmailValid && isEditAgeValid && isEditIpValid;
}
// Validate First Name
let validateEditFirstName=()=>{
    let input = document.getElementById('edit-fname');
    let inputFeedback = document.getElementById("edit-fname-feed");
    let regExp = /^[a-zA-Z]{2,10}$/;
    if(regExp.test(input.value)){
        makeValid(input,inputFeedback);
        return true;
    }
    else{
        makeInvalid(input,inputFeedback);
        return false;
    }
};

// Validate Last Name
let validateEditLastName=()=>{
    let input = document.getElementById('edit-lname');
    let inputFeedback = document.getElementById("edit-lname-feed");
    let regExp = /^[a-zA-Z]{2,10}$/;
    if(regExp.test(input.value)){
        makeValid(input,inputFeedback);
        return true;
    }
    else{
        makeInvalid(input,inputFeedback);
        return false;
    }
};

// Validate Email
let validateEditEmail=()=>{
    let input = document.getElementById('edit-email');
    let inputFeedback = document.getElementById("edit-email-feed");
    let regExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(regExp.test(input.value)){
        makeValid(input,inputFeedback);
        return true;
    }
    else{
        makeInvalid(input,inputFeedback);
        return false;
    }
};


// Validate Age
let validateEditAge=()=>{
    let input = document.getElementById('edit-age');
    let inputFeedback = document.getElementById("edit-age-feed");
    let regExp = /^[0-9]{1,2}$/;
    if(regExp.test(input.value)){
        makeValid(input,inputFeedback);
        return true;
    }
    else{
        makeInvalid(input,inputFeedback);
        return false;
    }
};

// Validate IP
let validateEditIP=()=>{
    let input = document.getElementById('edit-ip');
    let inputFeedback = document.getElementById("edit-ip-feed");
    let regExp = /^^(((?!25?[6-9])[12]\d|[1-9])?\d\.?\b){4}$/;
    if(regExp.test(input.value)){
        makeValid(input,inputFeedback);
        return true;
    }
    else{
        makeInvalid(input,inputFeedback);
        return false;
    }
};