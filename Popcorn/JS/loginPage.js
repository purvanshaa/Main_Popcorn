$(document).ready(function () {
    $('#loginForm').submit(function (event) {
        event.preventDefault();

        const email = $('#email').val();
        const password = $('#password').val();
        
        axios.get('http://localhost:3000/registerUser')
            .then(response => {
                var flag = 0;
                response.data.forEach(element => {
                    if(element.email === email){
                        if(element.password === password){
                            sessionStorage.setItem("email", element.email);
                            sessionStorage.setItem("userID", element.id);
                            sessionStorage.setItem("fullName", element.fname);
                            sessionStorage.setItem("isLogin", true);

                            localStorage.setItem('userId', element.id);
                            window.location.replace("home.html");
                        }else{
                            $("#loginError").text("Please enter correct password.");
                            $("#password").val("");
                        }
                        flag = 1;
                    }
                });
                if(flag == 0){
                    $("#loginError").text("User not found. Please register to login.");
                }
            })
            .catch(error => {
                console.error('Login failed:', error);
            });
    });
});