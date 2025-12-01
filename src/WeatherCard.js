import "./App.css";

export const WeatherCard = ({name, data}) => {

  return (
    <div className="weather-cards">
        <h3>{name}</h3>
        <h4>{data}</h4>
    </div>
  )
}
