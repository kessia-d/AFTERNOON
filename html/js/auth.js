var AUTH_URL = "http://localhost:5000/api/login";
var USER_url = "http://localhost:5000/api/registration";

function saveToken(token){
    localStorage.setItem("token",token);
}
function getToken(){
    return localStorage.getItem("token");
}

function saveUser(user){
    localStorage.setItem("user",JSON.stringifly(user));
}

function getUser(){
    var u = localStorage.getItem("user");
    return u? JSON.parse(u) : null;
}

function clearAuth(){
    localStorage.removeItem("token");
    localStorage.removeItem("user")
}

function requireGuest(){
    if(getToken()){
        window.location.href = getIndexPath();
    }
}
 function getLoginPath(){
    var depth = window.location.pathname.includes("/pages/") ? "../" : "";
    return depth + "pages/login.html";
}
 
function getIndexPath(){
    var depth = window.location.pathname.includes("/pages/") ? "../" : "";
    return depth + "pages/dashboard.html";
}

function requireLogin(){
    if(!getToken()){
        window.location.href = getLoginPath();
    }
}
