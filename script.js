async function getWeather(areaName){
    let url = `https://api.openweathermap.org/geo/1.0/direct?q=${areaName},IN&limit=1&appid=0f7d3255dc4038c4496e68acfb41372b`
    try{
    let response = await fetch(url)
    let data = await response.json()
    if(data.length === 0){
        alert('Location not found')
        return;
    }

    let lat = data[0].lat;
    let lon = data[0].lon;
    let state = data[0].state;
    let country = data[0].country;
    let name = data[0].name;

    const weatherurl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=0f7d3255dc4038c4496e68acfb41372b&units=metric`
    let weatherResponse = await fetch(weatherurl)
    let weatherData = await weatherResponse.json()
    console.log(weatherData)
    const result = document.getElementById("result")
    result.innerHTML = `
        <h2>${name}</h2>
            <p><strong>State:</strong> ${state}</p>
            <p><strong>Country:</strong> ${country}</p>
            <p><strong>Temperature: </strong>${weatherData.main.temp} °C</p>
            <p><strong>Feels like:</strong> ${weatherData.main.feels_like} °C</p>
            <p><strong>Humidity: </strong>${weatherData.main.humidity}%</p>
            <p><strong>Condition: </strong>${weatherData.weather[0].description}</p>`
    } 
    catch(error){
        console.log("Error fetching weather: ", error)
}
    }
    


function HandleSearch(){
    const areaName = document.getElementById("location").value;
    getWeather(areaName)
}