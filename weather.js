x=1;
// y=document.querySelector("input");
// http://api.weatherapi.com/v1/current.json?key=0c01d207c83844f782b145923261501&q=china&aqi=no

// url=("http://api.weatherapi.com/v1/current.json?key=0c01d207c83844f782b145923261501&q="+y.value+"&aqi=no");

async function k(url) {z=await fetch(url);
   data= await  z.json() ;
   console.log(data);

   image=document.querySelector("#image");
   image.style.backgroundImage="url("+data.current.condition.icon+")";
   


  temperatureincels=document.querySelector("#temperatureincelsius");
 Humidity= document.querySelector("#Humidity");
  temperatureinFahrenheit=document.querySelector("#temperatureinFahrenheit");
 Windspeed= document.querySelector("#Windspeed");
temperatureincels.innerText =data.current.temp_c;
Humidity.innerText=data.current.humidity;
Windspeed.innerText=data.current.gust_kph+" kph";
temperatureinFahrenheit.innerText=data.current.temp_f;
document.querySelector("#city").innerText=document.querySelector("input").value;

document.querySelector("input").value="";

}


x=document.querySelector("button");
x.addEventListener("click",()=>{console.log("hello");
  y=document.querySelector("input");
  url=("http://api.weatherapi.com/v1/current.json?key=0c01d207c83844f782b145923261501&q="+y.value+"&aqi=no");

k(url);




})