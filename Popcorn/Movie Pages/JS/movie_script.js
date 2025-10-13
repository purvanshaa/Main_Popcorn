let movies = [
    {
      name: "Total Dhamaal",
      des: "Total Dhamaal is a 2019 Indian Hindi-language adventure comedy film directed and written by Indra Kumar and loosely based on the 1963 Hollywood film",
      image: "../New Images/comedy movies/img1.jfif",
    },
    {
      name: "Kabhi Khushi Kabhi Gham",
      des: "Kabhi Khushi Kabhie Gham is a 2001 Hindi-language family drama film written and directed by Karan Johar and produced by Yash Johar under his banner Dharma Productions",
      image: "../New Images/family movies/img2.jfif",
    },
    {
      name: "Bhuj",
      des: "Bhuj: The Pride of India is a 2021 Indian Hindi-language war film directed by Abhishek Dudhaiya. Set during the Indo-Pakistani War of 1971, it follows Indian Air Force Squadron Leader Vijay Karnik",
      image: "../New Images/action movies/img1.jfif",
    },
  
    {
      name: "M.S.Dhoni",
      des: "M.S. Dhoni: The Untold Story is a 2016 Indian Hindi-language biographical sports drama film written and directed by Neeraj Pandey. It is based on the life of former Test, ODI and T20I captain of the Indian national cricket team, Mahendra Singh Dhoni",
      image: "../New Images/biopic movies/img1.jfif",
    },
  
    {
      name: "Cadaver",
      des: "Cadaver is a 2022 Indian Tamil-language police procedural thriller film directed by Anoop Panicker and written by Abhilash Pillai. The film was produced under Amala Paul Productions banner",
      image: "../New Images/crime movies/img1.jfif",
    },
  ];
  
  const carousel = document.querySelector(".carousel");
  let sliders = [];
  
  let slideIndex = 0; // track the current slide
  
  const createSlide = () => {
    if (slideIndex >= movies.length) {
      slideIndex = 0;
    }
  
    // create DOM Elements
    let slide = document.createElement("div");
    let imgElement = document.createElement("img");
    let content = document.createElement("div");
    let h1 = document.createElement("h1");
    let p = document.createElement("p");
  
    // attaching all element
    imgElement.appendChild(document.createTextNode(""));
    h1.appendChild(document.createTextNode(movies[slideIndex].name));
    p.appendChild(document.createTextNode(movies[slideIndex].des));
    content.appendChild(h1);
    content.appendChild(p);
    slide.appendChild(content);
    slide.appendChild(imgElement);
    carousel.appendChild(slide);
  
    // setting up images
    imgElement.src = movies[slideIndex].image;
    slideIndex++;
  
    // setting elements classnames
    slide.className = "slider";
    content.className = "slide-content";
    h1.className = "movie-title";
    p.className = "movie-des";
  
    sliders.push(slide);
  
    if (sliders.length) {
      sliders[0].style.marginLeft = `calc(-${100 * (sliders.length - 2)}% - ${30 * (sliders.length - 2)
        }px)`;
    }
  };
  
  for (let i = 0; i < 3; i++) {
    createSlide();
  }
  
  setInterval(() => {
    createSlide();
  }, 3000);
  
  // video cards
  
  const videoCards = document.querySelectorAll(".video-card");
  
  videoCards.forEach((item) => {
    item.addEventListener("mouseover", () => {
      let video = item.children[1];
      video.play();
    });
    item.addEventListener("mouseleave", () => {
      let video = item.children[1];
      video.pause();
    });
  });
  
  // cards sliders
  
  let cardContainers = document.querySelectorAll(".card-container");
  let preBtns = document.querySelectorAll(".pre-btn");
  let nxtBtns = document.querySelectorAll(".nxt-btn");
  
  // Function to scroll the card container to the left
  function scrollLeft(container) {
    container.scrollLeft -= container.clientWidth;
  }
  
  // Function to scroll the card container to the right
  function scrollRight(container) {
    container.scrollLeft += container.clientWidth;
  }
  
  // Attach click event listeners to previous and next buttons
  preBtns.forEach((preBtn, index) => {
    preBtn.addEventListener("click", () => {
      scrollLeft(cardContainers[index]);
    });
  });
  
  nxtBtns.forEach((nxtBtn, index) => {
    nxtBtn.addEventListener("click", () => {
      scrollRight(cardContainers[index]);
    });
  });
  
  