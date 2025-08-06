import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react"


export default function WeatherApp () {
    let [weatherInfo,setWeatherInfo] = useState({
    city: 'Delhi',
    feelsLike: 24,
    temp: 25,
    tempMin: 25,
    tempMax: 25,
    humidity: 47,
    weather: 'haze'
  })
  

  let updateInfo = (newInfo) =>{
    setWeatherInfo(newInfo);
  }

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Weather App !</h1>
      <SearchBox updateInfo={updateInfo}></SearchBox>
      <InfoBox info={weatherInfo}></InfoBox>
    </div>
  )
}
