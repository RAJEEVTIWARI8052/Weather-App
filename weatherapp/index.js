// console.log('hello ji!');
// const API_KEY = "460d9b6d60077f7a5f739029ae91bfb1"; // Replace if needed

// function renderWeatherInfo(data) {
//     let newPara = document.createElement('p');
//     newPara.textContent = `Current temperature in ${data.name}: ${data.main.temp.toFixed(2)} ℃`;
//     document.body.appendChild(newPara);
// }

// async function showWeather() {
//     let city = "goa";

//     try {
//         const response = await fetch(
//             `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
//         );

//         const data = await response.json();
//         if (data.cod !== 200) {
//             throw new Error(data.message);
//         }

//         console.log("weather data ->", data);
//         renderWeatherInfo(data);
//     } catch (error) {
//         console.error("Error fetching weather data:", error.message);
//     }
// }

// showWeather();

// //loader aaply kaise krte hai
// function switchTab(clickedTab){
//     apiErrorcontainer.classList.add.remove("active");
//     if(clickedTab!=currentTab){
//         currentTab.classList.remove("current-tab");
//         currentTab=clickedTab;
//         currentTab.classList.add("current-tab");

//         if(!searchForm.classList.contains("active")){
//             userInfoContainer.classList.remove("active");
//             grantAccesscontainer.classList.remove("active");
//             searchForm.classList.add("active");


//         }
//         else{
//             searchForm.classList.remove("active");
//             userInfoContainer.classList.remove("active");
           
//         }
//     }
// }

// function geoLocation(){
//     if(navigator.geolocation){
//         navigator.geolocation.getCurrentPosition(showPosition);
//     }else{
//         console.log("Geolocation is not supported by this browser.");   
//     }
// }
// function showPosition(position){
//     let lat=position.cords.latitude;
//     let long=position.cords.longitude;
//     console.log(lat,long);
// }



// const usertab = document.querySelector("[data-userWeather]");
// const searchTab = document.querySelector("[data-searchWeather]"); // fixed typo
// const userconatiner = document.querySelector(".weather-container");
// const grantAccesscontainer = document.querySelector(".grant-location-container"); // fixed typo
// const searchForm = document.querySelector(".data-searchForm");
// const loadingContainer = document.querySelector(".loading-container");
// const userinfocontainer = document.querySelector(".user-info-container");




// let currentTab=usertab;
// const API_KEY = "460d9b6d60077f7a5f739029ae91bfb1";
// currentTab.classList.add("current-tab");

// function switchTab(clickedTab){

//     if(clickedTab!=currentTab){
//         currentTab.classList.remove("current-tab");
//         currentTab=clickedTab;
//         currentTab.classList.add("current-tab");

//         if(!searchForm.classList.contains("active")){
//             //kya search form wala container is invisible hai then make it bvisible
//             userinfocontainer.classList.remove("active");
//             grantAccesscontainer.classList.remove("active");
//             searchForm.classList.add("active");
//         }
//         else{
//             //main phle search vale tab pe tha
//             //isko invisible krna pdega
//             searchForm.classList.remove("active");
//             userinfocontainer.classList.remove("active");
//             //ab mai your weather tab me aa gya hu then wea bhi display krna pdega
//             getfromSessionStorage();
//         }

//     }
// }
// usertab.addEventListener("click",()=>
//     //pass clicked tab as input parameter
//     switchTab(usertab));


// searchTab.addEventListener("click",()=>
//     //pass clicked tab as input parameter
//     switchTab(searchTab));

//     // check cords already present in session storage
// function getfromSessionStorage(){
//     const localcordinates=sessiionStorage.getItem("user-coordinates");
//     if(!localcordinates){
//         //agar nahi hai to grant access wala container dikhana hai
//         grantAccesscontainer.classList.add("active");
//     }
//     else{
//         //agr local cords pde hue hai toh use ude kro aur api call kro
//         const coordinates=JSON.parse(localcordinates);
//         fetchUserWeatherInfo(coordinates);
//     }

// }
// async function fetchUserWeatherInfo(coordinates){
//     const{lat,lon}=coordinates;
//     //make grant access wala container invisible
//     grantAccesscontainer.classList.remove("active");
//     //make loading wala container visible
//     loadingContainer.classList.add("active");
//     try{
//     const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
//     const data=await response.json();
//     loadingScreen.classList.remove("active");
//     userinfocontainer.classList.add("active");
//     renderWeatherInfo(data);

//     }
//     catch(err){
//         console.log("Error fetching weather data:", err.message);
//     }
// }
// function renderWeatherInfo(data){
//     // firstly we have to fetch the element
//     const cityName=document.querySelector("[data-cityName]");
//     const countryname=document.querySelector("[data-countryIcon]");
//     const weatherDesc=document.querySelector("[data-weather-descriptio]");
//     const weatherIcon=document.querySelector("[data-weatherIcon]");
//     const temperature=document.querySelector("[data-temp]");
//     const windSpeed=document.querySelector("[data-windSpeed]");
//     const humidity=document.querySelector("[data-humidity]");
//     const cloudiness=document.querySelector("[data-clouds]");


//     // fetch weather info obj and put it ui elements
//     //data ka cityname nikalna hai
//     cityName.innerText = data?.name;
//     countryIcon.src = `https://flagcdn.com/w200/${data?.sys?.country.toLowerCase()}.png`;
//     weatherDesc.innerText = data?.weather?.[0]?.description;
//     weatherIcon.src = `https://openweathermap.org/img/w/${data?.weather?.[0]?.icon}.png`;
//     temperature.innerText = `${data?.main?.temp} °C`;
//     windSpeed.innerText = `${data?.wind?.speed} m/s`;
//     humidity.innerText = `${data?.main?.humidity} %`;
//     cloudiness.innerText = `${data?.clouds?.all} %`;
// }
// function geoLocation(){
//     if(navigator.geolocation){
//         Navigator.geolocation.getCurrentPosition(showPosition);
//     }
//     else{
//         //shoe an alert for no geolocation suport avilable
//     }
// }

// function showPosition(position){
//     const userCordinates={
//         lat:position.coords.latitude,
//         lon:position.coords.logitude,
//     }
//     sessionStorage.setItem("user-coordinates",JSON.stringify(userCordinates));
// }

// const grantAccessBtn = document.querySelector("[data-grantLocation]");
// grantAccessBtn.addEventListener("click",geoLocation);

// searchForm.addEventListener("submit",(e)=>{
//     e.preventDefault();
//     let cityName=searchForm.querySelector("input").value;
//     if(cityName==="") return;
//     fetchSearchWeatherInfo(cityName);

// });

// async function fetchSearchWeatherInfo(city){
//     loadingContainer.classList.add("active");
//     userinfocontainer.classList.remove("active");
//     grantAccesscontainer.classList.remove("active");
//     try{
//         const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
//         const data=await response.json();
//         loadingContainer.classList.remove("active");
//         userinfocontainer.classList.add("active");
//         renderWeatherInfo(data);
//     }
//     catch(err){
//         console.log("Error fetching weather data:", err.message);
//     }
// }
const usertab = document.querySelector("[data-userWeather]");
const searchTab = document.querySelector("[data-searchWeather]");
const userContainer = document.querySelector(".weather-container");
const grantAccessContainer = document.querySelector(".grant-location-container");
const searchForm = document.querySelector("[data-searchForm]");
const loadingContainer = document.querySelector(".loading-container");
const userInfoContainer = document.querySelector(".user-info-container");

let currentTab = usertab;
const API_KEY = "460d9b6d60077f7a5f739029ae91bfb1";
currentTab.classList.add("current-tab");

function switchTab(clickedTab) {
  if (clickedTab !== currentTab) {
    currentTab.classList.remove("current-tab");
    currentTab = clickedTab;
    currentTab.classList.add("current-tab");

    if (!searchForm.classList.contains("active")) {
      userInfoContainer.classList.remove("active");
      grantAccessContainer.classList.remove("active");
      searchForm.classList.add("active");
    } else {
      searchForm.classList.remove("active");
      userInfoContainer.classList.remove("active");
      getFromSessionStorage();
    }
  }
}

usertab.addEventListener("click", () => switchTab(usertab));
searchTab.addEventListener("click", () => switchTab(searchTab));

function getFromSessionStorage() {
  const localCoordinates = sessionStorage.getItem("user-coordinates");
  if (!localCoordinates) {
    grantAccessContainer.classList.add("active");
  } else {
    const coordinates = JSON.parse(localCoordinates);
    fetchUserWeatherInfo(coordinates);
  }
}

async function fetchUserWeatherInfo(coordinates) {
  const { lat, lon } = coordinates;
  grantAccessContainer.classList.remove("active");
  loadingContainer.classList.add("active");

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    const data = await response.json();
    loadingContainer.classList.remove("active");
    userInfoContainer.classList.add("active");
    renderWeatherInfo(data);
  } catch (err) {
    console.error("Error fetching weather data:", err.message);
  }
}

function renderWeatherInfo(data) {
  const cityName = document.querySelector("[data-cityName]");
  const countryIcon = document.querySelector("[data-countryIcon]");
  const weatherDesc = document.querySelector("[data-weather-description]");
  const weatherIcon = document.querySelector("[data-weatherIcon]");
  const temperature = document.querySelector("[data-temp]");
  const windSpeed = document.querySelector("[data-windSpeed]");
  const humidity = document.querySelector("[data-humidity]");
  const cloudiness = document.querySelector("[data-clouds]");

  cityName.innerText = data?.name;
  if (data?.sys?.country) {
    countryIcon.src = `https://flagcdn.com/w200/${data.sys.country.toLowerCase()}.png`;
  }
  weatherDesc.innerText = data?.weather?.[0]?.description;
  weatherIcon.src = `https://openweathermap.org/img/w/${data?.weather?.[0]?.icon}.png`;
  temperature.innerText = `${data?.main?.temp} °C`;
  windSpeed.innerText = `${data?.wind?.speed} m/s`;
  humidity.innerText = `${data?.main?.humidity} %`;
  cloudiness.innerText = `${data?.clouds?.all} %`;
}

function geoLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showPosition);
  } else {
    alert("Geolocation not supported by your browser.");
  }
}

function showPosition(position) {
  const userCoordinates = {
    lat: position.coords.latitude,
    lon: position.coords.longitude,
  };
  sessionStorage.setItem("user-coordinates", JSON.stringify(userCoordinates));
  fetchUserWeatherInfo(userCoordinates);
}

const grantAccessBtn = document.querySelector("[data-grantLocation]");
grantAccessBtn.addEventListener("click", geoLocation);

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const cityName = searchForm.querySelector("[data-searchinput]").value;
  if (cityName === "") return;
  fetchSearchWeatherInfo(cityName);
});

async function fetchSearchWeatherInfo(city) {
  loadingContainer.classList.add("active");
  userInfoContainer.classList.remove("active");
  grantAccessContainer.classList.remove("active");

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    const data = await response.json();

    if (data?.cod === "404") {
      alert("City not found. Please try again.");
      loadingContainer.classList.remove("active");
      return;
    }

    loadingContainer.classList.remove("active");
    userInfoContainer.classList.add("active");
    renderWeatherInfo(data);
  } catch (err) {
    console.error("Error fetching weather data:", err.message);
  }
}
