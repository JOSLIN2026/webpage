function validation() {

    if (document.myForm.Name.value == "") {
        alert("Please provide your name!");
        return false;
    }

    if (document.myForm.college.value == "") {
        alert("Please provide your name of college!");
        return false;
    }

    if (document.myForm.Department.value == "-1") {
        alert("Please provide your Department!");
        return false;
    }

    alert("Submitted successfully!!!");
    return true;
}