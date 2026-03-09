import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get('city');

  if (!city) {
    return NextResponse.json({ error: 'City is required' }, { status: 400 });
  }

  const apiKey = process.env.WEATHER_API_KEY;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      return NextResponse.json({ error: 'City not found' }, { status: 404 });
    }

    // Return only the data we need
    return NextResponse.json({
      city:        data.name,
      country:     data.sys.country,
      temp:        Math.round(data.main.temp),
      feelsLike:   Math.round(data.main.feels_like),
      humidity:    data.main.humidity,
      description: data.weather[0].description,
      icon:        data.weather[0].icon,
      wind:        Math.round(data.wind.speed),
    });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch weather' }, { status: 500 });
  }
}