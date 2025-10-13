
$(document).ready(function () {
    const apiUrl = 'http://localhost:3000/movies';

    //Purvansha:start fetching data from db
    const movieWishList = 'http://localhost:3000/MovieWishlist'//purvansha
    wishListDataMovie = '';//pp
    moviesData = '';//pp

    axios.get(movieWishList).then(response => {
        wishListDataMovie = response.data;
        console.log("wishListData :00", wishListDataMovie);
    })
        .catch(error => {
            console.error('error fetching user details', error);
        });

    // axios.get(apiUrl).then(response => {//pp

    //     moviesData = response.data;
    //     console.log("moviesData :00", moviesData);


    // })
    //     .catch(error => {
    //         console.error('error fetching user details', error);
    //     });
    // var show = await checkSelectedItem();


    const urlParams = new URLSearchParams(window.location.search)
    //console.log(urlParams)
    var parameterString = urlParams.get('id');
    //console.log(parameterString)
    var paramsArray = parameterString.split('|');
    var show_id = parseInt(paramsArray[0]);
    //console.log(show_id)
    var video_id = parseInt(paramsArray[1]);
    //console.log(video_id)

    var show_name;
    const user_id = localStorage.getItem('userId');
    console.log(user_id)
    var show_image;
    var show_video;
    var singlevideo;

    async function getItem(tvshow) {
        var item;
        const cont = document.getElementById('image-container');
        for (let i = 0; i < tvshow.length; i++) {
            item = tvshow[i];
            if (item.id == show_id) {
                show_name = item.name;
                show_image = item.image;
                show_video = item.video;
                let showImg = document.createElement('img');
                showImg.classList.add('card-image');
                showImg.setAttribute("src", item.image);
                console.log(item.image)
                cont.appendChild(showImg);

                let showVideo = document.createElement('video');
                showVideo.classList.add('card-video');
                showVideo.setAttribute("src", "../videos/disney.mp4");
                showVideo.setAttribute("muted", true);
                showVideo.setAttribute("autoplay", true);

                cont.appendChild(showVideo);

                let btn = document.createElement('div');
                btn.classList.add('play-btn');
                btn_img = document.createElement('img');
                btn_img.classList.add('btn-img');
                btn_img.setAttribute("src", "../New Images/play_audio.png");

                var movietitle = document.getElementById("desc-container-title");
                movietitle.textContent = item.name;
                var moviedesc = document.getElementById("desc-container-desc");
                moviedesc.textContent = item.description;
                // singlevideo = item.video
                //console.log(singlevideo)
                btn_img.addEventListener('click', function () {
                    playVideo(item.name, item.video);
                });
                btn.appendChild(btn_img);
                cont.appendChild(btn);

                console.log("Hello")
                showRating(user_id, show_id);
                return item;
            }
        }
    }

    async function checkSelectedItem() {
        const response = await fetch(apiUrl)
        const data = await response.json();
        var tvshow = data.comedy_movies
        var show = await getItem(tvshow);
        if (show == null) {
            tvshow = data.family_movies;
            show = getItem(tvshow);
            if (show == null) {
                tvshow = data.action_movies;
                show = getItem(tvshow);
                if (show == null) {
                    tvshow = data.biopic_movies;
                    show = getItem(tvshow);
                    if (show == null) {
                        tvshow = data.crime_movies;
                        show = getItem(tvshow);
                    }
                }
            }
        }
        return show;
    }

    function showEpisodes(item, singlevideo) {
        //function showEpisodes(item) {
        var episodes = document.querySelector('.episodes');
        //console.log(singlevideo)
        for (let i = 0; i < singlevideo.length; i++) {
            //console.log(video_id)
            if (video_id != singlevideo[i].video_id) {
                var episodeData = document.createElement("div");
                episodeData.classList.add('episode-data');

                var episodeImg = document.createElement('img');
                episodeImg.classList.add('episode-img');
                episodeImg.setAttribute("src", item.image);

                var episodeName = document.createElement('div');
                episodeName.classList.add('episode-name');
                episodeName.textContent = item.name;

                episodeData.appendChild(episodeImg);
                episodeData.appendChild(episodeName);



                episodeData.addEventListener('click', function () {
                    window.location.href = `../HTML/tvshow_player.html?id=${item.id}|${singlevideo[i].video_id}`;
                })
                episodes.appendChild(episodeData);
            }
        }
    }
    async function main() {
        var show = await checkSelectedItem();
        // if (show) {
        //     //showEpisodes(show);
        //     showEpisodes(show, singlevideo);
        // }
    }
    main();


    function playVideo(name, video) {
        $("#modal-title").text(name);
        var myvideo = $("#modal-video");
        var srcElement = document.createElement("source");
        srcElement.src = video;
        srcElement.type = "video/mp4";
        myvideo.append(srcElement);
        $("#modal").fadeIn();
    }

    function closeModal() {
        $("#modal").fadeOut();
        //player.pause(); // Pause the video using video.js
    }
    $(window).click(function (e) {
        if (e.target.id === "modal") {
            closeModal();
        }
    });

    const apiUrl1 = 'http://localhost:3000/rating';
    var checkRating;

    async function checkAlreadyRated(user_id, show_id) {
        try {
            const response = await fetch(apiUrl1);
            const data = await response.json();

            for (let i = 0; i < data.length; i++) {
                const item = data[i];
                if (item.user_id == user_id && item.show_id == show_id) {
                    checkRating = item.myrating;
                    return true;
                }
            }
            return false;
        } catch (error) {
            console.error('Error fetching data', error);
            return false;
        }
    }

    function showRating(user_id, show_id) {
        checkAlreadyRated(user_id, show_id).then((rate) => {
            console.log(rate);
            if (rate) {
                $(".star:lt(" + checkRating + ")").addClass("active");
                $(".star").parent().addClass("unclickable");
            }
        });
    }

    var product_rating = 0;

    // Handle click on stars
    $(".star").on("click", function () {
        var clickedValue = $(this).data("value");
        product_rating = clickedValue;
        updateStars();
        $("#message").text("You rated the product " + product_rating + " stars.");

        // Simulate saving to JSON file (AJAX request to a server)
        saveRatingToJSON(product_rating);
    });

    function updateStars() {
        $(".star").removeClass("active");
        $(".star:lt(" + product_rating + ")").addClass("active");
    }
    function saveRatingToJSON(myrating) {
        checkAlreadyRated(user_id, show_id).then((rate) => {

            axios.post(apiUrl1, { user_id, show_id, show_name, myrating })
                .then(response => {
                    alert('Rating saved successfully');
                })
                .catch(error => {
                    console.error('Error adding user', error);
                })
        })
    }

    //purvansha:  start of add to wishlist 
    function addwishlist(show_id) {
        // var image ="Music player" +JSON.stringify(stringFullData.image).replace(/["]/g, '').slice(1);

        show_image= "Movie Pages"+JSON.stringify(show_image).replace(/[\"]/g, '').slice(2);

        // if(show_id===)
       axios.post(movieWishList, { show_name, show_image, show_id,user_id }).then(response => {
            console.log('user added successfully:', response.data);
            alert("data added succesfully");
            // getUserDetails();//refresh user details after addition
        }).catch(error => {
            console.error('error adding user : ', error);
        });
        


    }
    var clickBtn = document.getElementById('wishlist-btn');
    clickBtn.addEventListener('click', function () {

        addwishlist(show_id);
        //btn wishlist function purvansha

    })

});
// //purvansha:  end of add to wishlist 



// Star Plus Shows
/* $(document).ready(function () {
    const apiUrl = 'http://localhost:3000/movies';
    const urlParams = new URLSearchParams(window.location.search)

    var parameterString = urlParams.get('id');
    var paramsArray = parameterString.split('|');
    var show_id = parseInt(paramsArray[0]);
    console.log(show_id)
    var video_id = parseInt(paramsArray[1]);
    //console.log(video_id)

    var show_name;
    const user_id = 1;
    var show_image;
    var show_video;
    var singlevideo;

    async function getItem(movie) {
        var item;
        const cont = document.getElementById('image-container');
        for (let i = 0; i < movie.length; i++) {
            item = movie[i];
            if (item.id == show_id) {
                show_name = item.name;
                console.log(show_name)
                show_image = item.image;
                show_video = item.video;
                let showImg = document.createElement('img');
                showImg.classList.add('card-image');
                showImg.setAttribute("src", item.image);
                cont.appendChild(showImg);

                let showVideo = document.createElement('video');
                showVideo.classList.add('card-video');
                showVideo.setAttribute("src", "../videos/disney.mp4");
                showVideo.setAttribute("muted", true);
                showVideo.setAttribute("autoplay", true);

                cont.appendChild(showVideo);

                let btn = document.createElement('div');
                btn.classList.add('play-btn');
                btn_img = document.createElement('img');
                btn_img.classList.add('btn-img');
                btn_img.setAttribute("src", "../New Images/play_audio.png");

                singlevideo = item.video
                btn_img.addEventListener('click', function () {
                    playVideo(item.name, item.video);
                });
                btn.appendChild(btn_img);
                cont.appendChild(btn);

                showRating(user_id, show_id);
                return item;
            }
        }
    }

    async function checkSelectedItem() {
        const response = await fetch(apiUrl)
            const data = await response.json();
                var movie = data.comedy_movies
                var show = await getItem(movie);
                if (show == null) 
                {
                    movie = data.family_movies;
                    var show = getItem(movie);
                    if (show == null) 
                    {
                        movie = data.action_movies;
                        var show = getItem(movie);
                        if (show == null) 
                        {
                            movie = data.biopic_movies;
                            show = getItem(movie)
                            if (show == null) 
                            {
                                movie = data.crime_movies;
                                show = getItem(movie)
                            }
                        }
                    }
                }
                return show;
    }

    function showEpisodes(item, singlevideo) {
        //function showEpisodes(item) {
        var episodes = document.querySelector('.episodes');
        console.log(singlevideo)
        for (let i = 0; i < singlevideo.length; i++) {
            //console.log(video_id)
            if (video_id != singlevideo[i].video_id) {
                var episodeData = document.createElement("div");
                episodeData.classList.add('episode-data');

                var episodeImg = document.createElement('img');
                episodeImg.classList.add('episode-img');
                episodeImg.setAttribute("src", item.image);

                var episodeName = document.createElement('div');
                episodeName.classList.add('episode-name');
                episodeName.textContent = item.name;

                episodeData.appendChild(episodeImg);
                episodeData.appendChild(episodeName);

                episodeData.addEventListener('click', function () {
                    window.location.href = `../HTML/movie_player.html?id=${item.id}|${singlevideo[i].video_id}`;
                })

                episodes.appendChild(episodeData);
            }
        }
    }
    async function main() {
        var show = await checkSelectedItem();
        // if (show) {
        //     //showEpisodes(show);
        //     console.log("Hello")
        //     showEpisodes(show, singlevideo);
        // }
    }
    //main();

    /*
            movie = data.biopic_movies
            movie.forEach(item => {
                if (item.id == id) {
                    show_id = item.id;
                    showName = item.name;
                    let showImg = document.createElement('img');
                    showImg.classList.add('card-image');
                    showImg.setAttribute("src", item.image);
                    cont.appendChild(showImg);

                    let showVideo = document.createElement('video');
                    showVideo.classList.add('card-video');
                    showVideo.setAttribute("src", "../videos/marvel.mp4");
                    showVideo.setAttribute("muted", true);
                    showVideo.setAttribute("autoplay", true);

                    cont.appendChild(showVideo);

                    let btn = document.createElement('div');
                    btn.classList.add('play-btn');
                    btn_img = document.createElement('img');
                    btn_img.classList.add('btn-img');
                    btn_img.setAttribute("src", "../New Images/play_audio.png");
                    btn.appendChild(btn_img);
                    cont.appendChild(btn);
                }
            });
        })




    // var player = videojs("modal-video");
    function playVideo(name, video) {
        $("#modal-title").text(name);
        var myvideo = $("#modal-video");
        var srcElement = document.createElement("source");
        srcElement.src = video;
        srcElement.type = "video/mp4";
        myvideo.append(srcElement);
        $("#modal").fadeIn();
    }

    function closeModal() {
        $("#modal").fadeOut();
        player.pause(); // Pause the video using video.js
    }
    $(window).click(function (e) {
        if (e.target.id === "modal") {
            closeModal();
        }
    });

    const apiUrl1 = 'http://localhost:3000/rating';
    var checkRating;

    async function checkAlreadyRated(user_id, show_id) {
        try {
            const response = await fetch(apiUrl1);
            const data = await response.json();
            
            for (let i = 0; i < data.length; i++) {
                const item = data[i];
                if (item.user_id == user_id && item.show_id == show_id) {
                    checkRating = item.myrating;
                    return true;
                }
            }
            return false;
        } catch (error) {
            console.error('Error fetching data', error);
            return false;
        }
    }

    function showRating(user_id, show_id) {
        checkAlreadyRated(user_id, show_id).then((rate) => {
            console.log(rate);
            if (rate) {
                $(".star:lt(" + checkRating + ")").addClass("active");
                $(".star").parent().addClass("unclickable");
            }
        });
    }

    var product_rating = 0;

    // Handle click on stars
    $(".star").on("click", function () {
        var clickedValue = $(this).data("value");
        product_rating = clickedValue;
        updateStars();
        $("#message").text("You rated the product " + product_rating + " stars.");

        // Simulate saving to JSON file (AJAX request to a server)
        saveRatingToJSON(product_rating);
    });

    function updateStars() {
        $(".star").removeClass("active");
        $(".star:lt(" + product_rating + ")").addClass("active");
    }
    function saveRatingToJSON(myrating) {
        checkAlreadyRated(user_id, show_id).then((rate) => {
        
        axios.post(apiUrl1, { user_id, show_id, show_name, myrating})
            .then(response => {
                alert('Rating saved successfully');
            })
            .catch(error => {
                console.error('Error adding user', error);
            })
        })
    }
})   */