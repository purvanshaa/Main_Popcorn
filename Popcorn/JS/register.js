$(document).ready(function () {

    var notSameError = $("#notSameError");
    var mobileError = $("#mobileError");
    var emailError = $("#emailError");
    var passError = $("#passError");
    var fnameError = $("#fnameError");
    var flag = true;

    $('#fname').keyup(() => {
        const wordInFname = $('#fname').val().split(" ");
        if (wordInFname.length <= 1) {
            fnameError.text("Please enter full name");
            flag = false;
        } else {
            fnameError.text("");
            flag = true;
        }
    })

    $('#password').keyup(() => {
        if (IsValidPass($('#password').val()) == false) {
            passError.text("Password must have special char,uppercase,lowercase and a number");
            flag = false;
        } else {
            passError.text("");
            flag = true;
        } 
    })

    $('#cpassword').keyup(() => {
        if ($('#password').val() !== $('#cpassword').val()) {
            notSameError.text("Please enter same password");
            flag = false;
        } else {
            notSameError.text("");
            flag = true;
        }  
    })

    $('#mobile').keyup(() => {
        if($('#mobile').val().length == 10) {
            mobileError.text("");
            flag = true;
        }
        else if ($('#mobile').val().length < 10 || $('#mobile').val().length > 10) {
            mobileError.text("Please enter 10 digit number only");
            flag = false;
        }
    })

    $('#email').keyup(() => {
        if (IsEmail($('#email').val()) == false) {
            emailError.text("Please enter valid email with .com");
            flag = false;
        } else {
            emailError.text("");
            flag = true;
        }
    })

    $('#registrationForm').submit(function (event) {
        event.preventDefault();

        const fname = $('#fname').val();
        const password = $('#password').val();
        const mobile = $('#mobile').val();
        const email = $('#email').val();
        
        const token = generateToken(); // Replace with your token generation logic
        console.log(flag);

        if (flag == true) {
            axios.post('http://localhost:3000/registerUser', { fname, password, mobile, email })
                .then(response => {
                    console.log('Registration successful:', response.data);
                    const userData = { email, password, token };

                    // alert('Registration successful. Please log in.');
                    window.location.replace("loginPage.html");
                })
                .catch(error => {
                    console.error('Registration failed:', error);
                });
        }

    });
});
function generateToken() {
    // Replace this with your token generation logic
    return 'dummyToken';
}

function IsEmail(email) {
    var regex = /^([a-zA-Z0-9_\.\-\+])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    if (!regex.test(email)) {
        return false;
    }
    else {
        return true;
    }
}
function IsValidPass(password) {
    var regex = /^(?=.*[0-9])(?=.*[!@#$%^&*])(?=.*[A-Z])[a-zA-Z0-9!@#$%^&*]{8,16}$/;
    if (!regex.test(password)) {
        return false;
    }
    else {
        return true;
    }
}