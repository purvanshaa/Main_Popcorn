const apiUrl = '  http://localhost:3000/data';
const apiSongUrl = '  http://localhost:3000/Songwishlist';//new
const apiWishlist = 'http://localhost:3000/wishlist';
const apiMovies ='http://localhost:3000/MovieWishlist';
var fullData = '';
var wishListData = '';
//get the datra
function getUserDetails() {
    axios.get(apiUrl).then(response => {
    //    displayUserDetails(response.data);
       console.log(response.data);
        fullData = response.data;
    })
        .catch(error => {
            console.error('error fetching user details', error);
        });
//fetch songs data new
axios.get(apiSongUrl).then(response => {
    //    displayUserDetails(response.data);
       console.log(response.data);
        users = response.data;
        displayUserSongsDetails(response.data);
        function displayUserSongsDetails(users) {

            //display data
            document.getElementById('card-container-song').innerHTML = users.map((item) => {
                var { image, productName, id } = item;
                return (
                    `<div class='card'>
                            <img  src="${image}" class='card-img' alt="imagedisplay"/>
                        <div class='card-body'>
                        <h2 class="name">${productName}</h2>
                          
        
                        <button class="watchlist-btn" onclick='removeSongsFavourite(${id})'>remove favourite</button>
                        </div>
                    </div>`
                )
            }).join('')
        
        }
    })
        .catch(error => {
            console.error('error fetching user details', error);
        });

    //fetch wishlist data

    axios.get(apiWishlist).then(response => {
        // displayUserDetails(response.data);
        displayUserDetails(response.data);
        wishListData = response.data;
        console.log("wishListData :00", wishListData);
    })
        .catch(error => {
            console.error('error fetching user details', error);
        });
}
//fetch wishlist data and displahy

$(document).ready(() => {
    getUserDetails();//fetch user details on page load

});


//fetch / display bthe user details and edit 
function displayUserDetails(users) {

    //display data
    document.getElementById('card-container-wish').innerHTML = users.map((item) => {
        var { image, productName, id } = item;
        return (
            `<div class='card'>
                    <img  src="${image}" class='card-img' alt="imagedisplay"/>
                <div class='card-body'>
                <h2 class="name">${productName}</h2>
                <button class="watchlist-btn" onclick='removeFavourite(${id})'>remove favourite</button>
                </div>
            </div>`
        )
    }).join('')

}

//function for deleting data from wishlist movie db data

function removeFavourite(fetchId){
    axios.delete(`${apiWishlist}/${fetchId}`).then(response=>{
        console.log('user delete succesfully', response.data);
        getUserDetails();//refresh user details after delete
    }).catch(error=>{
        console.error('error deleting user : ', error);
    });
}

//remove songs favourite
function removeSongsFavourite(fetchId){
    axios.delete(`${apiSongUrl}/${fetchId}`).then(response=>{
        console.log('user delete succesfully', response.data);
        getUserDetails();//refresh user details after delete
    }).catch(error=>{
        console.error('error deleting user : ', error);
    });
  }

  //remove movies favourite
function removeMoviesFavourite(fetchId){
    axios.delete(`${apiMovies}/${fetchId}`).then(response=>{
        console.log('user delete succesfully', response.data);
        getUserDetails();//refresh user details after delete
    }).catch(error=>{
        console.error('error deleting user : ', error);
    });
  }


    axios.get(apiMovies).then(response => {
        // displayUserDetails(response.data);
        wishListData = response.data;
        const propertyToCheck = 'show_id';
        const uniqueData = Array.from(new Set(wishListData.map(item => item[propertyToCheck])))
  .map(uniqueId => wishListData.find(item => item[propertyToCheck] === uniqueId));

// Print the unique data
console.log(uniqueData);

          displayMovieUserDetails(uniqueData);

            
   function displayMovieUserDetails(users){

    document.getElementById('card-container-movies').innerHTML = users.map((item) => {
        var { show_image, show_name, id } = item;
        return (
            `<div class='card'>
                    <img  src="${show_image}" class='card-img' alt="imagedisplay"/>
                <div class='card-body'>
                <h2 class="name">${show_name}</h2>
                  

                <button class="watchlist-btn" onclick='removeMoviesFavourite(${id})'>remove favourite</button>
                </div>
            </div>`
        )
    }).join('')

        }


    })
        .catch(error => {
            console.error('error fetching user details', error);
        });
   
  
