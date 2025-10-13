$(document).ready(function(){
    
    const data = $("#loginFun");
    var isLogin = sessionStorage.getItem("isLogin");

    if(isLogin === "true"){
        var fullName = sessionStorage.getItem("fullName");
        data.html(`<p class="text-primary mt-3 fs-6 mx-3">Welcome, ${fullName}!!</p>`);
    }else{
        data.html();
    }
})