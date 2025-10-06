const apikey = '6db259897095b2eaf7c1bc9685119705';
const url = 'https://api.openweathermap.org/data/2.5/weather?units=metric&q=';

const now = new Date();
document.getElementById('d').textContent = now.toLocaleDateString('en-US', { weekday: 'long' });
document.getElementById('my').textContent = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

const resultDiv = document.getElementById("result");
const errorText = document.getElementById("error");

async function getWeather() {
  const city = document.getElementById('city').value.trim();

  if (!city) {
    showError("Please enter a city name.");
    return;
  }

  try {
    const response = await fetch(`${url}${city}&appid=${apikey}`);
    const data = await response.json();

    if (data.cod !== 200) {
      showError("City not found. Please try again.");
      return;
    }

    document.getElementById('cityname').innerHTML = `${data.name}, ${data.sys.country}`;
    document.getElementById('temp').innerHTML = `${Math.round(data.main.temp)}°C`;
    document.getElementById('weather').innerHTML = `${data.weather[0].description}`;
    document.getElementById('wind').innerHTML = `💨 Wind<br>${data.wind.speed} m/s`;
    document.getElementById('humidity').innerHTML = `💧 Humidity<br>${data.main.humidity}%`;

    errorText.style.display = "none";
    resultDiv.style.display = "block";
    setTimeout(() => resultDiv.classList.add("show"), 10);

  } catch (error) {
    showError("Unable to fetch data. Please check your internet connection.");
    console.error(error);
  }
}

function showError(msg) {
  errorText.textContent = msg;
  errorText.style.display = "block";
  resultDiv.classList.remove("show");
  setTimeout(() => (resultDiv.style.display = "none"), 300);
}
