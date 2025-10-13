const apiSong = 'http://localhost:3000/songs';
const apiFocus = 'http://localhost:3000/Focus';

var fullData='';
  $(document).ready(() => {
    getUserDetails();//fetch user details on page load  
    
  function getUserDetails() {
    axios.get(apiFocus).then(response => {
      displayAtsearch(response.data);
         console.log(response.data, "SONGS");
      fullData = response.data;
      // Objectdata= JSON.parse(fullData);
      const categories = [...new Set(response.data.map((item) => { return item }))];
      document.getElementById('search-input').addEventListener('keyup', (e) => {
      
          var element = document.getElementById("myDIV");
          element.classList.remove("hide");
        const searchData = e.target.value.toLowerCase();
  
        const filteredData = categories.filter((item) => {
          return (
            item.name.toLowerCase().includes(searchData)
          )
        })
        displayAtsearch(filteredData)
      });

      function displayAtsearch(fullData) {
        //display data
        document.getElementById('list-search').innerHTML = fullData.map((item) => {
            var { name, image,id, audioPath } = item;

            return (`
            <div class="item">
                        <img src="${image}" /> 
                        <div class="play"></div>
                        <h4 class="des">${name}</h4> 
                        <audio src="${audioPath}" controls></audio> 
                        <button class="watchlist-btn" onclick='openAddUser(${id})'>Add to favorite</button>
                        
                    </div>
                    `)
        }).join('')
      }
    })
      .catch(error => {
        console.error('error fetching user details', error);
      });
  }
  });
