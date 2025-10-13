const apiUrl = 'http://localhost:3000/movies';

var wishListData = '';
var fullData = '';
var Objectdata;

//get the datra
function getUserDetails() {
  axios.get(apiUrl).then(response => {
    var data = response.data
    
    var comedy_movies = data.comedy_movies
    var family_movies = data.family_movies
    var action_movies = data.action_movies
    var biopic_movies = data.biopic_movies
    var crime_movies = data.crime_movies

    //console.log(categories)
    document.getElementById('search-input').addEventListener('keyup', (e) => {

      var element = document.getElementById("search-div");
      element.classList.remove("hide");

      const searchData = e.target.value.toLowerCase();
      if (searchData == "") {
        element.classList.add("hide");
      }

      var categories = [
        { name: 'Comedy', data: comedy_movies },
        { name: 'Family', data: family_movies },
        { name: 'Action', data: action_movies },
        { name: 'Biopic', data: biopic_movies },
        { name: 'Crime', data: crime_movies }
      ];
      var filteredResults = [];

      categories.forEach(category => {
        //console.log(category.data)
        const filteredData = category.data.filter(item => {
          console.log(item.name)
          return item.searchCategory.toLowerCase().includes(searchData);
        });
        //console.log(filteredData)
        if (filteredData.length > 0) {
          filteredResults.push({
            category: category.name,
            data: filteredData
          });
        }
      });

      displayAtsearch(filteredResults);
    });
  });

  function displayAtsearch(filteredResults) {
    document.getElementById('card-container1').innerHTML = '';
    filteredResults.forEach(categoryData => {
      const { category, data } = categoryData;
      const categoryHtml = data.map(item => {
        var { name, image, id } = item;
        return (
          `<div class='card'>
                  <img  src="${image}" class='card-img' alt="imagedisplay"/>
                  <div class='card-body'>
                  <h2 class="name">${name}</h2>
                  <button class="watchlist-btn" onclick='openAddUserForm(${id})'>Add to wishlist</button>
                  </div>
              </div>`
        )
      }).join('')
      document.getElementById('card-container1').innerHTML += categoryHtml;
    });

  }
}

$(document).ready(function () {
  getUserDetails();
})

