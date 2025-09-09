import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
import "./SearchBox.css";

export default function SearchBox({updateInfo}){

    let [city,setCity]=useState("");
    let [error,setError]=useState(false);
    let API_URL = "https://api.openweathermap.org/data/2.5/weather";
    let API_KEY = "48c001a5b0b27cf91db23084706de824";
    

    let getWeatherInfo = async()=>{
        try{
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonRespone = await response.json();
            let result = {
                city : city,
                temp : jsonRespone.main.temp,
                tempMin : jsonRespone.main.temp_min,
                tempMax : jsonRespone.main.temp_max,
                humidity : jsonRespone.main.humidity,
                feelsLike : jsonRespone.main.feels_like,
                weather : jsonRespone.weather[0].description
            }
            return result;
        }catch(err){
            throw err;
        }
    }

    let handleChange = (event)=>{
        setCity(event.target.value);
    }

    let handleSubmit = async(event)=>{
        try{
            event.preventDefault();
            setCity("");
            let newInfo = await getWeatherInfo();
            updateInfo(newInfo);
            setError(false);
        }catch(err){
            setError(true);
        }
    }

    return(
        <div className='SearchBox'>
            <form onSubmit={handleSubmit} >
                <TextField id="city" 
                           label="City Name" 
                           variant="outlined"
                           value={city}
                           required
                           onChange={handleChange}
                          />
                          <br /><br />
                <Button variant="contained" type='submit'>
                    Search
                </Button>
            </form>
            {error && <p style={{color:"red"}}>No such Place exists!</p>}
        </div>
    );
}