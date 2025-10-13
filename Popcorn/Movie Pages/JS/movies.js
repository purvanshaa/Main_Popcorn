// function addToWishlist(item)
// {
//     let id = item.id;
//     console.log(id);
//     console.log(category)
//     let category = item.category;
//     let name = item.name;
//     const apiUrl = 'http://localhost:3000/user_wishlist';
//     axios.post(apiUrl, {id, category, name})
//       .then(response => {
//         alert('Wishlist updated successfully');
//         window.open("../HTML/Movies.html");
//       })
//       .catch(error => {
//         console.error('Error adding user', error);
//       })
// }

//Comedy Movies
fetch('http://localhost:3000/movies')
  .then(response => response.json())
  .then(data => {
    const comedymovies = data.comedy_movies;
    console.log(comedymovies);
    const cardCont1 = document.getElementById('cardCont1');
    comedymovies.forEach(item => {
      
      const category = item.category[1];
      let showDiv1 = document.createElement('div');
      showDiv1.classList.add('card');
      let showImg = document.createElement('img');
      showImg.classList.add('card-img');
      showImg.setAttribute("src", item.image);
      showDiv1.appendChild(showImg);

      let showData = document.createElement('div');
      showData.classList.add('card-body');
      let h2 = document.createElement('h2');
      h2.classList.add('name');
      h2.innerText = item.name;
      showData.appendChild(h2);

      let btn = document.createElement('button');
      btn.classList.add('watchlist-btn');
      btn.innerText = "Add to wishlist";
      showData.appendChild(btn);
      showDiv1.appendChild(showData);

      btn.addEventListener('click', function () {
        addToWishlist(item);
      });

      const sid=0;
      showDiv1.addEventListener('click', function()
      {
        window.location.href = `../HTML/movie_player.html?id=${item.id}|${sid}`;
      })
      cardCont1.appendChild(showDiv1);
    });

    // Family Movies
    const familymovies = data.family_movies;
    const cardCont2 = document.getElementById('cardCont2');
    familymovies.forEach(item => {
      let showDiv = document.createElement('div');
      showDiv.classList.add('card');
      let showImg = document.createElement('img');
      showImg.classList.add('card-img');
      showImg.setAttribute("src", item.image);
      showDiv.appendChild(showImg);

      let showData = document.createElement('div');
      showData.classList.add('card-body');
      let h2 = document.createElement('h2');
      h2.classList.add('name');
      h2.innerText = item.name;
      showData.appendChild(h2);

      let btn = document.createElement('button');
      btn.classList.add('watchlist-btn');
      btn.innerText = "Add to wishlist";
      showData.appendChild(btn);
      showDiv.appendChild(showData);

      btn.addEventListener('click', function () {
        addToWishlist(item);
      });

      const sid=0;
      showDiv.addEventListener('click', function()
      {
        window.location.href = `../HTML/movie_player.html?id=${item.id}|${sid}`;
      })
      cardCont2.appendChild(showDiv);
    });

    // Action Movies
    const actionmovies = data.action_movies;
    const cardCont3 = document.getElementById('cardCont3');
    actionmovies.forEach(item => {
      let showDiv = document.createElement('div');
      showDiv.classList.add('card');
      let showImg = document.createElement('img');
      showImg.classList.add('card-img');
      showImg.setAttribute("src", item.image);
      showDiv.appendChild(showImg);

      let showData = document.createElement('div');
      showData.classList.add('card-body');
      let h2 = document.createElement('h2');
      h2.classList.add('name');
      h2.innerText = item.name;
      showData.appendChild(h2);

      let btn = document.createElement('button');
      btn.classList.add('watchlist-btn');
      btn.innerText = "Add to wishlist";
      showData.appendChild(btn);
      showDiv.appendChild(showData);

      btn.addEventListener('click', function () {
        addToWishlist(item);
      });

      const sid=0;
      showDiv.addEventListener('click', function()
      {
        window.location.href = `../HTML/movie_player.html?id=${item.id}|${sid}`;
      })
      cardCont3.appendChild(showDiv);
    });

    // Biopic Movies
    const biopicmovies = data.biopic_movies;
    const cardCont4 = document.getElementById('cardCont4');
    biopicmovies.forEach(item => {
      let showDiv = document.createElement('div');
      showDiv.classList.add('card');
      let showImg = document.createElement('img');
      showImg.classList.add('card-img');
      showImg.setAttribute("src", item.image);
      showDiv.appendChild(showImg);

      let showData = document.createElement('div');
      showData.classList.add('card-body');
      let h2 = document.createElement('h2');
      h2.classList.add('name');
      h2.innerText = item.name;
      showData.appendChild(h2);

      let btn = document.createElement('button');
      btn.classList.add('watchlist-btn');
      btn.innerText = "Add to wishlist";
      showData.appendChild(btn);
      showDiv.appendChild(showData);

      btn.addEventListener('click', function () {
        addToWishlist(item);
      });

      const sid=0;
      showDiv.addEventListener('click', function()
      {
        window.location.href = `../HTML/movie_player.html?id=${item.id}|${sid}`;
      })
      cardCont4.appendChild(showDiv);
    });

    // Crime Movies
    const crimemovies = data.crime_movies;
    const cardCont5 = document.getElementById('cardCont5');
    crimemovies.forEach(item => {
      let showDiv = document.createElement('div');
      showDiv.classList.add('card');
      let showImg = document.createElement('img');
      showImg.classList.add('card-img');
      showImg.setAttribute("src", item.image);
      showDiv.appendChild(showImg);

      let showData = document.createElement('div');
      showData.classList.add('card-body');
      let h2 = document.createElement('h2');
      h2.classList.add('name');
      h2.innerText = item.name;
      showData.appendChild(h2);

      let btn = document.createElement('button');
      btn.classList.add('watchlist-btn');
      btn.innerText = "Add to wishlist";
      showData.appendChild(btn);
      showDiv.appendChild(showData);

      btn.addEventListener('click', function () {
        addToWishlist(item);
      });

      const sid=0;
      showDiv.addEventListener('click', function()
      {
        window.location.href = `../HTML/movie_player.html?id=${item.id}|${sid}`;
      })
      cardCont5.appendChild(showDiv);
    });
  });