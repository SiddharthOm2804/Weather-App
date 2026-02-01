document.querySelector('button').addEventListener('click',()=>{
    const Place = document.getElementById("Location").value;
    function updateTemp(data){
        document.getElementById("Info").innerText = `
        Today's Tempreature: ${data.current.temp_c}
        Wind Speed: ${data.current.wind_kph}
        Humadity : ${data.current.humidity}`;
    }
    const Prom = fetch(`http://api.weatherapi.com/v1/current.json?key=eae4e902e07444cc88a40552260102&q=${Place}&aqi=no`);
    Prom
    .then(response=>response.json())
    .then(data=>updateTemp(data));
})
