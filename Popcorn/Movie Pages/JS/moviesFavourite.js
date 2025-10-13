// const dataUrl = ' http://localhost:3000/songs';
// const WishlistApi = 'http://localhost:3000/Songwishlist';
const movieApi = '  http://localhost:3000/movies';
const movieWishList = 'http://localhost:3000/MovieWishlist'


const urlParams = new URLSearchParams(window.location.search)
//console.log(urlParams)
var id = urlParams.get('id');
console.log(id)

ListMovieData = '';
wishListDataMovie = ''
$(document).ready(function () {
    // const apiUrl = 'http://localhost:3000/movies';

    const urlParams = new URLSearchParams(window.location.search)
    var id = urlParams.get('id');
    console.log(id)

    axios.get(movieApi).then(response => {

        ListMovieData = response.data;
        console.log("wishListData :00", wishListDataMovie);

    })
        .catch(error => {
            console.error('error fetching user details', error);
        });


    axios.get(movieWishList).then(response => {

        wishListDataMovie = response.data;
        console.log("wishListData :00", wishListDataMovie);

    })
        .catch(error => {
            console.error('error fetching user details', error);
        });

    var clickBtn = document.getElementById('wishlist-btn');
    clickBtn.addEventListener('click', function () {
        addwishlist(id);
        //btn wishlist function purvansha
        function addwishlist(idFetch) {

            alert(id, "neha");
            // e.preventDefault();
            for (var i = 0; i < ListMovieData.length; i++) {

                var stringFullData = ListMovieData[i];
                var checkID = JSON.stringify(ListMovieData[i].id);
                console.log("checkID : ", checkID)
                // alert(checkID);
                if (idFetch == checkID) {

                    // var wishlistId = JSON.stringify(wishListData[i]);
                    var flag = 0;

                    for (var j = 0; j < wishListDataMovie.length; j++) {
                        var wishlistID = JSON.stringify(wishListDataMovie[j].itemId).replace(/["]/g, '');


                        if ((idFetch == wishlistID)) {
                            // alert(wishlistID + "  hello");
                            flag = flag + 1;
                            console.log("flag : " + flag + "  " + (idFetch == wishlistID) + "wishlistID : " + wishlistID + "idfetch :" + idFetch);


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

                        axios.post(movieWishList, { productName, image, itemId }).then(response => {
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
    })


});