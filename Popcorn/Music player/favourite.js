const dataUrl = ' http://localhost:3000/songs';
const WishlistApi = 'http://localhost:3000/Songwishlist';


var wishListData = '';
var fullData = '';
var Objectdata;
//get the datra
function getUserDetails() {
  axios.get(dataUrl).then(response => {
    // displayAtsearch(response.data);
       console.log(response.data);
    fullData = response.data;
  
  })
    .catch(error => {
      console.error('error fetching user details', error);
    });



  //fetch wishlist data

  axios.get(WishlistApi).then(response => {
    
    wishListData = response.data;
    console.log("wishListData :00", wishListData);

  })
    .catch(error => {
      console.error('error fetching user details', error);
    });

}



getUserDetails();//fetch user details on page load

function openAddUser(idFetch) {
//  e.preventDefault();
  for (var i = 0; i < fullData.length; i++) {

    var stringFullData = fullData[i];
    var checkID = JSON.stringify(fullData[i].id);
    if (idFetch == checkID) {

      // var wishlistId = JSON.stringify(wishListData[i]);
      var flag = 0;

      for (var j = 0; j < wishListData.length; j++) {
        var wishlistID = JSON.stringify(wishListData[j].itemId).replace(/["]/g, '');


        if ((idFetch == wishlistID)) {
                    flag = flag + 1;

        }
      }
      //  alert(flag + "last flag value");
      if (flag == 0) {
        alert("data added succefully");
        console.log("data match");
        var name = JSON.stringify(stringFullData.name).replace(/["]/g, '');
        
        var image ="Music player" +JSON.stringify(stringFullData.image).replace(/["]/g, '').slice(1);
        console.log(image);
        var audioPath = JSON.stringify(stringFullData.audioPath).replace(/["]/g, '');
        var itemId = JSON.stringify(stringFullData.id).replace(/["]/g, '');

        console.log(image);

        axios.post(WishlistApi, { name, image, itemId ,audioPath}).then(response => {
          console.log('user added successfully:', response.data);
          // getUserDetails();//refresh user details after addition
        }).catch(error => {
          console.error('error adding user : ', error);
        });
        break;
      }


    }
  }


}




//display and remove code 









$(document).ready(() => {
  //code for logout
  // alert(product.data)

});

