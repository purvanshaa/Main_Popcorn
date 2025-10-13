
//1st
const apiUrl = 'http://localhost:3000/songs';
const apiUrl1 = 'http://localhost:3000/Focus';


//get the data
function getUser1Details() {
  axios.get(apiUrl).then(response => {
    displayUser1Details(response.data);
    console.log(response.data);
  })
    .catch(error => {
      console.error('error fetching user details', error);
    });

}

// if(Element.user_id === user_id && Element.show_id === show_id){
//   alert
// }


// //fetch / display bthe user details and edit 
function displayUser1Details(users) {
  document.getElementById('list').innerHTML = users.map((item) => {
    var { name, image, id, audioPath } = item;

    return (`
    <div class="item">
                <img src="${image}" /> 
                <div class="play"></div>
                <h4 class="des">${name}</h4> 
              
                <button class="watchlist-btn" onclick='openAddUser(${id})'>Add to favorite</button>
                <button type="button" class="btn btn-primary" data-toggle="modal" data-target="#audioModal">
                Play Audio
              </button>  
   
              <div class="modal" id="audioModal" >
             <div class="modal-dialog">
             <div class="modal-content" style= "background-color : black">

      <!-- Modal Header -->
      <div class="modal-header">
        <h4 class="modal-title">Audio Player</h4>
        <button type="button" class="close" data-dismiss="modal">&times;</button>
      </div>

      <!-- Modal Body -->
      <div class="modal-body">
      <img src="${image}" /> 
      <div class="play"></div>
      <h4 class="des">${name}</h4> 
      <audio src="${audioPath}" controls></audio> 
      <button class="watchlist-btn" onclick='openAddUser(${id})'>Add to favorite</button>
      </div>

      <!-- Modal Footer -->
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
      </div>

    </div>
  </div>
</div>
            </div>
            `)
  }).join('')
}

//2nd 

//get the data
function getUser2Details() {
  axios.get(apiUrl1).then(response => {
    displayUser2Details(response.data);
    console.log(response.data);

  })
    .catch(error => {
      console.error('error fetching user details', error);
    });

}

// //fetch / display the user details and edit 
function displayUser2Details(users) {
  document.getElementById('list1').innerHTML = users.map((item) => {
    var { name, image, id, audioPath } = item;

    return (`
    <div class="item">
                <img src="${image}" /> 
                <div class="play"></div>
                <h4 class="des">${name}</h4> 
              
                <button class="watchlist-btn" onclick='openAddUser(${id})'>Add to favorite</button>
 <button type="button" class="btn btn-primary" data-toggle="modal" data-target="#audioModal">
                Play Audio
              </button>  
              
                <div class="modal" id="audioModal" >
  <div class="modal-dialog">
    <div class="modal-content" style= "background-color : black">

      <!-- Modal Header -->
      <div class="modal-header">
        <h4 class="modal-title">Audio Player</h4>
        <button type="button" class="close" data-dismiss="modal">&times;</button>
      </div>

      <!-- Modal Body -->
      <div class="modal-body">
      <img src="${image}" /> 
      <div class="play"></div>
      <h4 class="des">${name}</h4> 
      <audio src="${audioPath}" controls></audio> 
      <button class="watchlist-btn" onclick='openAddUser(${id})'>Add to favorite</button>
      </div>

      <!-- Modal Footer -->
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
      </div>

    </div>
  </div>
</div>
            </div>
            `)
  }).join('')
}

$(document).ready(() => {
  getUser1Details();//fetch user details on page load
  //code for logout
  getUser2Details();

});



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

let cardContainers = document.querySelectorAll(".list");
let preBtns = document.querySelectorAll(".pre-btn");
let nxtBtns = document.querySelectorAll(".nxt-btn");

// Function to scroll the card container to the left
function scrollLeft(container) {
  console.log(container.scrollLeft)
  console.log(container.clientWidth)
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

