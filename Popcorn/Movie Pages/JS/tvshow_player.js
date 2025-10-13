// Star Plus Shows
$(document).ready(function () {
    const apiUrl = 'http://localhost:3000/tvshows';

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
    var show_image;
    var show_video;
    var singlevideo;

    async function getItem(tvshow) {
        var item;
        const cont = document.getElementById('image-container');
        for (let i = 0; i < tvshow.length; i++) {
            console.log(show_id)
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

                let desc_container = document.getElementById('desc-container');
                let desc_container1 = document.getElementById('desc-container1');
                let desc_cont_title = document.getElementById('desc-container-title');
                let desc_cont_desc = document.getElementById('desc-container-desc');
                desc_cont_title.innerText = show_name;
                desc_cont_desc.innerText = item.description;


                singlevideo = item.video
                console.log(singlevideo)
                btn_img.addEventListener('click', function () {
                    playVideo(item.name, singlevideo[video_id].path);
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
        var tvshow = data.starplus_shows
        var show = await getItem(tvshow);
        if (show == null) {
            tvshow = data.zeetv_shows;
            show = getItem(tvshow);
            if (show == null) {
                tvshow = data.sonytv_shows;
                show = getItem(tvshow);
                if (show == null) {
                    tvshow = data.reality_shows;
                    show = getItem(tvshow);
                    if (show == null) {
                        tvshow = data.comedy_shows;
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
        // let new_videoid = singlevideo[i].length-1;
        // var episodeData = document.createElement("div");
        //         episodeData.classList.add('episode-data');

        //         var episodeImg = document.createElement('img');
        //         episodeImg.classList.add('episode-img');
        //         episodeImg.setAttribute("src", item.image);

        //         var episodeInfo = document.createElement("div");
        //         episodeInfo.classList.add('episode-info');

        //         var episodeName = document.createElement('div');
        //         episodeName.classList.add('episode-name');
        //         episodeName.textContent = item.name;

        //         var episodeDesc = document.createElement('div');
        //         episodeDesc.classList.add('episode-desc');
        //         episodeDesc.textContent = "Episode No. "+singlevideo[i].video_id+ " - "+singlevideo[i].date;

        //         episodeInfo.appendChild(episodeName);
        //         episodeInfo.appendChild(episodeDesc)

        //         episodeData.appendChild(episodeImg);
        //         episodeData.appendChild(episodeInfo);
        //         // episodeData.appendChild(episodeDesc)

        //         episodeData.addEventListener('click', function () {
        //             window.location.href = `../HTML/tvshow_player.html?id=${item.id}|${singlevideo[i].video_id}`;
        //         })
        //         episodes.appendChild(episodeData);
        //     }


        for (let i = singlevideo.length-2; i>0 ; i--) {
            //console.log(video_id)
            let new_videoid = singlevideo[i].video_id;
            if (video_id != new_videoid && new_videoid != 5) {
                var episodeData = document.createElement("div");
                episodeData.classList.add('episode-data');

                var episodeImg = document.createElement('img');
                episodeImg.classList.add('episode-img');
                episodeImg.setAttribute("src", item.image);

                var episodeInfo = document.createElement("div");
                episodeInfo.classList.add('episode-info');

                var episodeName = document.createElement('div');
                episodeName.classList.add('episode-name');
                episodeName.textContent = item.name;

                var episodeDesc = document.createElement('div');
                episodeDesc.classList.add('episode-desc');
                episodeDesc.textContent = "Episode No. "+singlevideo[i].video_id+ " - "+singlevideo[i].date;

                episodeInfo.appendChild(episodeName);
                episodeInfo.appendChild(episodeDesc)

                episodeData.appendChild(episodeImg);
                episodeData.appendChild(episodeInfo);
                // episodeData.appendChild(episodeDesc)

                episodeData.addEventListener('click', function () {
                    window.location.href = `../HTML/tvshow_player.html?id=${item.id}|${singlevideo[i].video_id}`;
                })
                episodes.appendChild(episodeData);
            }
        }
    }
    async function main() {
        var show = await checkSelectedItem();
        if (show) {
            //showEpisodes(show);
            showEpisodes(show, singlevideo);
        }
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
        console.log("user id : "+user_id)
        checkAlreadyRated(user_id, show_id).then((rate) => {
            console.log(rate);
            if (rate) {
                $(".star:lt(" + checkRating + ")").addClass("active");
                $(".star").parent().addClass("unclickable");
            }
        });
    }

    showRating(user_id, show_id);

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
})