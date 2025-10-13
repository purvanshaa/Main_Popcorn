$(document).ready(function(){
    
if (sessionStorage.getItem("isLogin") === "true") {

    const apiUrls = 'http://localhost:3000/registerUser'

    var userId = sessionStorage.getItem("userID");
    var fullName = sessionStorage.getItem("fullName");

    function updateProfile() {
        var gname = document.getElementById("details")
        gname.innerHTML += `<input type="text" id="fName" class="form-control mb-0"
        placeholder="Enter Your Name" autocomplete="off" value="${fullName}" required>`;
    }
    updateProfile();
    }

    $("#profile").submit(function(e){
        e.preventDefault();
        const apiUrls = 'http://localhost:3000/registerUser'
        var userId = sessionStorage.getItem("userID");
        const updateName = document.getElementById("fName").value;
        console.log(updateName);
        axios.patch(`${apiUrls}/${userId}`, {fname: updateName})
        .then(()=>{
            sessionStorage.setItem("fullName", updateName);
            updateProfile();
            alert("Profile updated");
            window.location.replace("home.html");
        }).catch(err=>{
            console.log("Error", err);
        })
    })
});