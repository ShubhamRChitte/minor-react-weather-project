import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function Weather(){

    let [info,setInfo]=useState({
        city:"Nashik",
        temp : 24.97,
        tempMin : 24.97,
        tempMax : 24.97,
        humidity : 85,
        feelsLike : 25.74,
        weather : "overcast clouds",
    });

    let updateInfo = (newInfo)=>{
        setInfo(newInfo);
    }
    
    return(
        <div style={{textAlign:"center"}}>
            <h2>Weather App by Shubham</h2>
            <SearchBox updateInfo ={updateInfo} />
            <InfoBox info={info}/>
        </div>
    )
}