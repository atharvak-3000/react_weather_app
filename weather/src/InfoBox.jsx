import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Typography from '@mui/material/Typography'
import './InfoBox.css';
import AcUnitIcon from '@mui/icons-material/AcUnit'
import SunnyIcon from '@mui/icons-material/Sunny'
import WaterDropIcon from '@mui/icons-material/WaterDrop'

export default function InfoBox ({ info }) {
  const IMG =
    'https://plus.unsplash.com/premium_photo-1673081112888-f877c594ad18?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  const RAIN =
    'https://images.unsplash.com/photo-1620385019253-b051a26048ce?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  const HOT =
    'https://images.unsplash.com/photo-1493936734716-77ba6da66365?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  const COLD =
    'https://images.unsplash.com/photo-1484278786775-527ac0d0b608?q=80&w=1061&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  return (
    <div className='InfoBox'>
      <div className='card-container'>
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={info.humidity > 80 ? RAIN : info.temp > 15 ? HOT : COLD}
          />
          <CardContent>
            <Typography gutterBottom variant='h5' component='div'>
              {info.city}{' '}
              {info.humidity > 80 ? <WaterDropIcon/> : info.temp > 15 ? <SunnyIcon/> : <AcUnitIcon/>}
            </Typography>
            <Typography component="div" variant='body2' sx={{ color: 'text.secondary' }}>
              <p>Temperature = {info.temp}&deg;C</p>
              <p>Humidity = {info.humidity}%</p>
              <p>Min Temp = {info.tempMin}&deg;C</p>
              <p>Max Temp = {info.tempMax}&deg;C</p>
              <p>
                This weather can be described as <i>{info.weather} </i>and feels
                like {info.feelsLike}.
              </p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
