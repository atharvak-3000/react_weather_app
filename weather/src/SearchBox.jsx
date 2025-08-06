import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import './SearchBox.css'
import { useState } from 'react'
export default function SearchBox ({updateInfo}) {
  let [city, setCity] = useState('')
  let [error,setError] = useState(false);
  const API_URL = 'https://api.openweathermap.org/data/2.5/weather'
  const API_KEY = "7b6e2847bcc1cb336b6a1b2d108e738b"

 let getWeatherInfo = async () => {
  try {
    let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
    let jsonResponse = await response.json();

    if (!response.ok) {
      // API returned an error like 404 or invalid API key
      throw new Error(jsonResponse.message || 'Error fetching weather');
    }

    setError(false); // clear error if any

    let result = {
      city: city,
      temp: jsonResponse.main.temp,
      tempMin: jsonResponse.main.temp_min,
      tempMax: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      feelsLike: jsonResponse.main.feels_like,
      weather: jsonResponse.weather[0].description,
    };

    console.log(result);
    return result;
  } catch (err) {
    console.error("Fetch error:", err.message);
    setError(true);
    return null;
  }
};


  

  let handleChange = event => {
    setCity(event.target.value)
  }

  let handleSubmit = async(event) => {
    try{
      event.preventDefault()
    console.log(city)
    setCity('')
    let newInfo = await getWeatherInfo();
    if(newInfo){
      updateInfo(newInfo);
    }
    }catch(err){
      setError(true);
    }
  }

  return (
    <div className='SearchBox'>
      <form action=''>
        <TextField
          id='city'
          label='city name'
          variant='outlined'
          required
          onChange={handleChange}
        />
        <br /> <br />
        <Button onClick={handleSubmit} variant='contained' type='submit'>
          Search
        </Button>
        {error && <div style={{color:"red"}}>No Such Place !</div>}
      </form>
      
    </div>
  )
}
