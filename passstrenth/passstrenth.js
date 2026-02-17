function check() {

  let pass = document.getElementById("pass").value;

  let result = document.getElementById("result");

  if (pass.length < 4) {
  document.getElementById("result").innerText = "week Password";
  document.getElementById("result").style.color = "red";
  }

  else if (pass.length < 8) {
     document.getElementById("result").innerText = "medium Password";
  document.getElementById("result").style.color = "red";
  }

else {
  document.getElementById("result").innerText = "strong Password";
  document.getElementById("result").style.color = "green";
}

}