export const translateWeather = (description) => {
  const translations = {
    'Sunny': 'Солнечно',
    'Clear': 'Ясно',
    'Partly cloudy': 'Переменная облачность',
    'Cloudy': 'Облачно',
    'Overcast': 'Пасмурно',
    'Mist': 'Туман',
    'Patchy rain possible': 'Возможны дожди',
    'Patchy snow possible': 'Возможен снег',
    'Patchy sleet possible': 'Возможен мокрый снег',
    'Patchy freezing drizzle possible': 'Возможна ледяная морось',
    'Thundery outbreaks possible': 'Возможны грозы',
    'Blowing snow': 'Метель',
    'Blizzard': 'Снежная буря',
    'Fog': 'Туман',
    'Freezing fog': 'Ледяной туман',
    'Patchy light drizzle': 'Морось',
    'Light drizzle': 'Легкая морось',
    'Freezing drizzle': 'Ледяная морось',
    'Heavy freezing drizzle': 'Сильная ледяная морось',
    'Patchy light rain': 'Небольшой дождь',
    'Light rain': 'Легкий дождь',
    'Moderate rain': 'Дождь',
    'Heavy rain': 'Сильный дождь',
    'Light freezing rain': 'Легкий ледяной дождь',
    'Moderate or heavy freezing rain': 'Ледяной дождь',
    'Light sleet': 'Легкий мокрый снег',
    'Moderate or heavy sleet': 'Мокрый снег',
    'Patchy light snow': 'Небольшой снег',
    'Light snow': 'Легкий снег',
    'Patchy moderate snow': 'Снег',
    'Moderate snow': 'Снег',
    'Patchy heavy snow': 'Сильный снег',
    'Heavy snow': 'Сильный снег',
    'Ice pellets': 'Ледяная крупа',
    'Light rain shower': 'Ливень',
    'Moderate or heavy rain shower': 'Сильный ливень',
    'Torrential rain shower': 'Проливной ливень',
    'Light sleet showers': 'Мокрый снег',
    'Moderate or heavy sleet showers': 'Сильный мокрый снег',
    'Light snow showers': 'Снегопад',
    'Moderate or heavy snow showers': 'Сильный снегопад',
    'Light showers of ice pellets': 'Ледяная крупа',
    'Moderate or heavy showers of ice pellets': 'Сильная ледяная крупа',
    'Patchy light rain with thunder': 'Дождь с грозой',
    'Moderate or heavy rain with thunder': 'Сильный дождь с грозой',
    'Patchy light snow with thunder': 'Снег с грозой',
    'Moderate or heavy snow with thunder': 'Сильный снег с грозой'
  };

  return translations[description] || description;
};

export const getWeatherIcon = (description) => {
  const desc = description.toLowerCase();
  
  if (desc.includes('sunny') || desc.includes('clear')) {
    return '☀️';
  } else if (desc.includes('partly cloudy')) {
    return '⛅';
  } else if (desc.includes('cloudy') || desc.includes('overcast')) {
    return '☁️';
  } else if (desc.includes('rain') || desc.includes('drizzle')) {
    return '🌧️';
  } else if (desc.includes('snow') || desc.includes('sleet') || desc.includes('blizzard')) {
    return '❄️';
  } else if (desc.includes('thunder') || desc.includes('storm')) {
    return '⛈️';
  } else if (desc.includes('fog') || desc.includes('mist')) {
    return '🌫️';
  } else {
    return '🌈';
  }
};

export const getBackgroundColor = (description) => {
  return 'rgba(255, 255, 255, 0.1)';
};