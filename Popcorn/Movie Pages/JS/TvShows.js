// function addToWishlist(item) {
//     let id = item.id;
//     console.log(id);
//     console.log(category)
//     let category = item.category;
//     let name = item.name;
//     const apiUrl = 'http://localhost:3000/user_wishlist';
//     axios.post(apiUrl, { id, category, name })
//         .then(response => {
//             alert('Wishlist updated successfully');
//             window.open("../HTML/Movies.html");
//         })
//         .catch(error => {
//             console.error('Error adding user', error);
//         })
// }

// Star Plus Shows
fetch('http://localhost:3000/tvshows')
    .then(response => response.json())
    .then(data => {
        const starplus = data.starplus_shows
        const cardCont1 = document.getElementById('cardCont1');
        starplus.forEach(item => {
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

            const sid = 0;
            showDiv.addEventListener('click', function () {
                window.location.href = `../HTML/tvshow_player.html?id=${item.id}|${sid}`;
            })
            cardCont1.appendChild(showDiv);
        });

        // Zee Tv Shows
        const zeetv = data.zeetv_shows;
        const cardCont2 = document.getElementById('cardCont2');
        zeetv.forEach(item => {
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
           
            const sid = 0;
            showDiv.addEventListener('click', function () {
                window.location.href = `../HTML/tvshow_player.html?id=${item.id}|${sid}`;
            })
            cardCont2.appendChild(showDiv);
        });

        // Sony Tv Shows
        const sonytv = data.sonytv_shows;
        const cardCont3 = document.getElementById('cardCont3');
        sonytv.forEach(item => {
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

            const sid = 0;
            showDiv.addEventListener('click', function () {
                window.location.href = `../HTML/tvshow_player.html?id=${item.id}|${sid}`;
            })
            cardCont3.appendChild(showDiv);
        });

        //Reality Shows
        const realityshow = data.reality_shows;
        const cardCont4 = document.getElementById('cardCont4');
        realityshow.forEach(item => {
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

            const sid = 0;
            showDiv.addEventListener('click', function () {
                window.location.href = `../HTML/tvshow_player.html?id=${item.id}|${sid}`;
            })
            cardCont4.appendChild(showDiv);
        });

        // Comedy Shows
        const comedyshows = data.comedy_shows;
        const cardCont5 = document.getElementById('cardCont5');
        comedyshows.forEach(item => {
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

            const sid = 0;
            showDiv.addEventListener('click', function () {
                window.location.href = `../HTML/tvshow_player.html?id=${item.id}|${sid}`;
            })
            cardCont5.appendChild(showDiv);
        });
    });  