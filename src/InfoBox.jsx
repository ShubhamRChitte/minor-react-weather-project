import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";

export default function InfoBox({info}){
    const RainURL = "https://media.istockphoto.com/id/498063665/photo/rainy-landscape.webp?s=1024x1024&w=is&k=20&c=JmmkAKBNVz2QC2YaXGl8lLvYQYrn6SYXt_FPtN-8JUc="
    const HotURL = "https://images.unsplash.com/photo-1504370805625-d32c54b16100?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHdlYXRoZXIlMjBob3R8ZW58MHx8MHx8fDA%3D";
    const ColdURL = "https://plus.unsplash.com/premium_photo-1670604649107-a0171e5f1bd0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d2VhdGhlciUyMGNvbGR8ZW58MHx8MHx8fDA%3D";
    return(
       <div className='InfoBox'>
        <div className='cardContainer'>
            <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={info.humidity>80
                        ?RainURL
                        :info.temp>15
                        ?HotURL
                        :ColdURL
                    }
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                    {info.city}
                    </Typography>
                    <Typography variant="body2" component="span" sx={{ color: 'text.secondary'}}>
                    <p>Temperature = {info.temp}&deg;C</p>
                    <p>Humidity = {info.humidity}</p>
                    <p>Min Temp = {info.tempMin}&deg;C</p>
                    <p>Max Temp = {info.tempMax}&deg;C</p>
                    <p>
                        The weather can be described as <i>{info.weather}</i> and feels 
                            like {info.feelsLike}&deg;C
                    </p>
                    </Typography>
                </CardContent>
            
            </Card>
        </div>
       </div>
    );
}