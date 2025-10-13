const dataUrl = '  http://localhost:3000/data';
const WishlistApi = 'http://localhost:3000/wishlist';
const RecommendeddataUrl = '  http://localhost:3000/Populardata';


var wishListData = '';
var fullData = '';
var Objectdata;
//get the datra
function getUserDetails() {
  axios.get(dataUrl).then(response => {
    displayAtsearch(response.data);
       console.log(response.data);
    // fullData = response.data;
    // Objectdata= JSON.parse(fullData);
    const categories = [...new Set(response.data.map((item) => { return item }))]

    document.getElementById('search-input').addEventListener('keyup', (e) => {
    
        var element = document.getElementById("myDIV");
        element.classList.remove("hide");
      

      const searchData = e.target.value.toLowerCase();

      const filteredData = categories.filter((item) => {
        return (
          item.category.toLowerCase().includes(searchData)
        )
      })
      displayAtsearch(filteredData)
    });
    function displayAtsearch(fullData) {


      //display data
      document.getElementById('card-container1').innerHTML = fullData.map((item) => {
        var { image,link, productName,category, id } = item;
        // alert("hello");
        return (
          `<div class='card'>
                      <img  src="${image}" class='card-img' alt="imagedisplay"/>
                  <div class='card-body'>
                  <h2 class="name">${productName}</h2>
                 
                  <button><a href="${link}" class="videoClass">play</a></button> 

                  <button class="watchlist-btn" onclick='openAddUserForm(${id})'>add to watch</button>
                  </div>
              </div>`
        )
      }).join('')
    }

  })
    .catch(error => {
      console.error('error fetching user details', error);
    });

    // <h6 class="des">
    // ${category}</h6>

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

function openAddUserForm(idFetch) {
 // e.preventDefault();
  for (var i = 0; i < fullData.length; i++) {

    var stringFullData = fullData[i];
    var checkID = JSON.stringify(fullData[i].id);
    // console.log("checkID : ", checkID)
    // alert(checkID);
    if (idFetch == checkID) {

      // var wishlistId = JSON.stringify(wishListData[i]);
      var flag = 0;

      for (var j = 0; j < wishListData.length; j++) {
        var wishlistID = JSON.stringify(wishListData[j].itemId).replace(/["]/g, '');


        if ((idFetch == wishlistID)) {
          // alert(wishlistID + "  hello");
                    flag = flag + 1;
          console.log("flag : "+ flag + "  "  + (idFetch == wishlistID) + "wishlistID : " + wishlistID + "idfetch :" + idFetch);


        }
      }
      //  alert(flag + "last flag value");
      if (flag == 0) {
        console.log("data match");
        var productName = JSON.stringify(stringFullData.productName).replace(/["]/g, '');
        var image = JSON.stringify(stringFullData.image).replace(/["]/g, '');;
        // var price = JSON.stringify(stringFullData.price).replace(/["]/g, '');;
        var itemId = JSON.stringify(stringFullData.id).replace(/["]/g, '');;
        console.log(productName);

        axios.post(apiWishlist, { productName, image, itemId }).then(response => {
          console.log('user added successfully:', response.data);
          alert("data added succesfully");
          // getUserDetails();//refresh user details after addition
        }).catch(error => {
          console.error('error adding user : ', error);
        });
        break;
      }


    }
  }


}
//fetch / display recommended for you details
function getUserRecomDetails() {

  //fetch wishlist data

  axios.get(RecommendeddataUrl).then(response => {
      // displayUserDetails(response.data);
      displayUserRecomendedDetails(response.data);

  })
      .catch(error => {
          console.error('error fetching user details', error);
      });
}
//fetch wishlist data and displahy

$(document).ready(() => {
  displayUserRecomendedDetails();//fetch user details on page load

});





function displayUserRecomendedDetails(users) {

  //display data
  document.getElementById('card-container2').innerHTML = users.map((item) => {
      var { link, image, productName, id  } = item;
      // console.log("id "+ id +" link: "+ link);
      
      return (
          `<div class='card'>
                  <a href="./wishlist.html"><img  src="${image}" class='card-img' alt="imagedisplay"/></a>
              <div class='card-body'>
              <h2 class="name">${productName}</h2>
              <button><a href="${link}" class="videoClass">play</a></button> 
              <button class="watchlist-btn" onclick='openAddUserForm(${id})'>add to favourite</button>
              </div>
             
          </div>`
      )
  }).join('')

}
{/* <button><a href="./homeVideo/index.html">play</a></button>  */}
getUserRecomDetails();

$(document).ready(() => {
  //code for logout
  // alert(product.data)

});

