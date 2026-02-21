let city = document.getElementById("city")
let btn = document.getElementById("btn")
let title = document.getElementById("title")
let apiKey =  "e82b05cec6413af3feaaf9b623982f3d"

btn.addEventListener("click",function(e){
    e.preventDefault()
    let cityName = city.value
    let apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`
    fetch(apiUrl)
    .then(response => response.json())
    .then(result=>{
        console.log(result);
        title.innerHTML="${result.name}: ${result.main.temp}"
    })
    .catch(err => {
            console.log(err)
        })
})