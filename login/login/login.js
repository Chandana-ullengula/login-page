let userDiv = document.getElementById("users");

async function fetchData() {
    let response = await (fetch("https://jsonplaceholder.typicode.com/users"));
    let data = await response.json();
    console.log(data);
    let userNames = "";
    for (let i = 0; i < data.length; i++) {
       userNames += data[i].name + "<br>";
    }

    userDiv.innerHTML = userNames;
}
fetchData();

function handleLogin(e) {
    e.preventDefault();
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    if(username == "" || password == "") {
        message.textContent = "Username or password cannot be empty";
        message.style.color = "red";
    }
      else if(
        username === "chandanasri2126@gmail.com" &&
        password === "1234567"
    ) {
        message.textContent = "Login Succesfull";
        message.style.color = "green";
    } else {
        console.log(username+password);
        
        message.textContent = "username and password do not match";
        message.style.color = "red";
    }
}
document.getElementById("submit").addEventListener("click",handleLogin)
        