 let apiKey ="e07eca8edee02f57a694b24aa810f736"
 //https://api.openweathermap.org/data/2.5/weather?q={city name},{state code},{country code}&appid={API key}
    let searchBtn = document.querySelector("search-btn");
    let resultBox = document.querySelector("#result");
    searchBtn.addEventListener("click", async()=> {
        let cityName = document.querySelector("#city-name").value.trim();
        if(cityName ==="") {
resultBox.innnerHTMl = "<h3 style='color:rgb(182,32,42); text-align:center"<Please Enter a city Name></h3>";
        }
        try{
            let response=await fetch(
'https://api.openweathermap.org/data/2.5/weather?q={city name},{state code},{country code}&appid={API key}&units=metric'
        );
        console.log(!Response);
        if(!Response.ok){
            resultBox.innerHTML='<h3 style="color; rgb(182,32,42); text-align:center">city
            Not Found...</h3>';
            return;
        }

        let data = await response.json()
        console.log(data);
        resultBox.innerHTML = `
        <h2>${data.name},${data.sys.country}</h2>
        <h3>Temperature: ${data.main.temp} \({}^{\circ }\)C)</h3>
        <p><b>Wind Speed:</b> ${data.wind.speed} m/s</p>
        <p><b>Humidity:</b> ${data.main.humidity} g/m<sup>3</sup></p>
    } catch(error){
        console.log(error, "Errorin fetching data...");
    }
        }
    });