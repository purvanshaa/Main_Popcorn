let movies = [
  {
    name: "Anupama",
    des: "Anupamaa is an Indian Hindi-language television drama series that premiered on 13 July 2020 on Star Plus and streams digitally on Disney+ Hotstar",
    image: "../New Images/starplus/img1.jfif",
  },
  {
    name: "Radha Mohan",
    des: " Radha Mohan is an Indian Hindi language Supernatural romantic drama television series produced by Prateek Sharma under Studio LSD Private Limited",
    image: "../New Images/zee tv/img1.jfif",
  },
  {
    name: "Bade Acche Lagte Hai",
    des: "Bade Achhe Lagte Hain is a Hindi Indian soap opera that aired on Sony Entertainment Television from 30 May 2011 to 10 July 2014.",
    image: "../New Images/sony tv/img1.jfif",
  },

  {
    name: "Dance+",
    des: "Dance Plus is an Indian Hindi-language reality dance competition television series produced by Frames Production house and Urban Brew Studios",
    image: "../New Images/reality show/img1.jfif",
  },

  {
    name: "The Kapil Sharma Show",
    des: "The Kapil Sharma Show is an Indian Hindi-language stand-up comedy and talk show broadcast by Sony Entertainment Television. Hosted by Kapil Sharma",
    image: "../New Images/comedy/img1.jfif",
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

