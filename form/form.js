let submitbtn = document.getElementById("submitbtn");
let msg = document.getElementById("msg");

submitbtn.onclick = function () {

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;

  if (name === "") {
    msg.innerText = "enter name";
    msg.style.color = "red";
    return;
  }
  if (email.indexOf("@") === -1) {
    msg.innerText = "enter email";
    msg.style.color = "red";
    return;
  }
  if (pass.length < 6) {
    msg.innerText = "enter 6 letter pass";
    msg.style.color = "red";
    return;
  }

  msg.innerText = "submitted successfully!";
  msg.style.color = "green";
}