const apiUrls = 'http://localhost:3000/registerUser'

$(document).ready(function () {

    $('#updatepsw').submit(function (event) {
        event.preventDefault();
        console.log("entered");

        const oldpassword = $("#oldpassword").val();
        const newpassword = $("#newpassword").val();
        
        console.log(oldpassword, newpassword);

        sessionStorage.setItem("oldpassword", oldpassword);
        sessionStorage.setItem("newpassword", newpassword);
        
        const userID = sessionStorage.getItem("userID");

        console.log(userID);

        axios.get('http://localhost:3000/registerUser')
            .then(response => {
                var flag = 0;
                response.data.forEach(element => {
                    if(element.id == userID){
                        console.log("User ID matched");
                        if(element.password == oldpassword){
                        console.log("User Password matched");

                            updatePassword(userID, newpassword);
                            // console.log("Password updated successfull");
                            setTimeout(()=>{
                                alert("Password Updated Successfully");
                            }, 0);
                            window.location.replace("loginPage.html");

                        }else{
                            $("#wrongPassword").text("Please enter correct password.");
                            $("#oldpassword").val("");
                        }
                        flag = 1;
                    }
                });
                if(flag == 0){
                    $("#wrongPassword").text("");
                }
            })
            .catch(error => {
                console.error('Old password incorrect:', error);
            });
    });
});
function updatePassword(userID, newPassword){
    axios.patch(`${apiUrls}/${userID}`, {password: newPassword}).then(response =>{
        console.log('Password updated successfully: ', response.data);

    }).catch(error =>{
        console.error('Error updating password: ', error);
    });
}