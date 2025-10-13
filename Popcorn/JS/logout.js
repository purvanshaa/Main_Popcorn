
$('#logout').click(()=>{
    // alert("Click")
    sessionStorage.clear()
    window.location.replace("home.html");
});