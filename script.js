function mobileNumberCheck() {
  let str = document.querySelector("#tel").value;
  let pattern = /^[6-9]\d{9}$/;

  let result = pattern.test(str);
  
  if(str === "") {
    window.alert("Please enter the mobile number");
  }
  else if(result) {
    window.alert("Mobile number entered is correct");
  }
  else {
    window.alert("Mobile number entered is incorrect");
  }
}

function passwordCheck() {
  let str = document.querySelector("#password").value;
  let pattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{7,}$/;

  let result = pattern.test(str);
  if(str === "") {
    window.alert("Please enter the mobile number");
  }
  else if(result) {
    window.alert("Password is correct");
  }
  else {
    window.alert("Password is incorrect");
  }
}