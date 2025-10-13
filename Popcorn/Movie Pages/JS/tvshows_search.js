const apiUrl = 'http://localhost:3000/tvshows';

var wishListData = '';
var fullData = '';
var Objectdata;

//get the datra
function getUserDetails() {
  axios.get(apiUrl).then(response => {
    var data = response.data
    
    var starplus_shows = data.starplus_shows
    var zeetv_shows = data.zeetv_shows
    var sonytv_shows = data.sonytv_shows
    var reality_shows = data.reality_shows
    var comedy_shows = data.comedy_shows

    //console.log(categories)
    document.getElementById('search-input').addEventListener('keyup', (e) => {

      var element = document.getElementById("search-div");
      element.classList.remove("hide");

      const searchData = e.target.value.toLowerCase();
      if (searchData == "") {
        element.classList.add("hide");
      }

      var categories = [
        { name: 'StarPlus', data: starplus_shows },
        { name: 'ZeeTv', data: zeetv_shows },
        { name: 'SonyTv', data: sonytv_shows },
        { name: 'Reality', data: reality_shows },
        { name: 'Comedy', data: comedy_shows }
      ];
      var filteredResults = [];

      categories.forEach(category => {
        console.log(category.data)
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

