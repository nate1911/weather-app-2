'use client';

import { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const { data: session, status } = useSession();
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
  if (status === 'unauthenticated') {
    router.push('/login');
  }
}, [status]);

if (status === 'loading' || status === 'unauthenticated') {
  return null;
}

  const searchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
      const data = await res.json();
      if (!res.ok) { setError(data.error); setWeather(null); }
      else setWeather(data);
    } catch { setError('Something went wrong'); }
    setLoading(false);
  };

  const popularCities = ['London', 'Tokyo', 'New York', 'Paris', 'Sydney', 'Dubai'];

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      {/* Header */}
      <header className="flex justify-between items-center max-w-3xl mx-auto mb-10">
        <h1 className="text-xl font-bold text-sky-400">🌤 WeatherApp</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-400 text-sm">Hi, {session?.user?.name}</span>
          <button onClick={() => signOut()}
            className="text-sm text-gray-400 hover:text-white border border-gray-700 px-3 py-1.5 rounded-lg">
            Sign out
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-2">Search Weather</h2>
        <p className="text-gray-400 mb-8">Search any city around the world</p>

        {/* Search bar */}
        <div className="flex gap-3 mb-6">
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && searchWeather()}
            placeholder="Enter a city name..."
            className="flex-1 bg-gray-900 border border-gray-700 rounded-xl px-5 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-sky-500"
          />
          <button onClick={searchWeather} disabled={loading}
            className="bg-sky-500 hover:bg-sky-400 text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-50">
            {loading ? '...' : 'Search'}
          </button>
        </div>

        {/* Quick city buttons */}
        <div className="flex flex-wrap gap-2 mb-8">
          {popularCities.map(c => (
            <button key={c} onClick={() => { setCity(c); }}
              className="text-sm bg-gray-800 hover:bg-gray-700 text-gray-300 px-4 py-2 rounded-full">
              {c}
            </button>
          ))}
        </div>

        {/* Error */}
        {error && <p className="text-red-400 mb-4">⚠ {error}</p>}

        {/* Weather result */}
        {weather && (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-3xl font-bold">{weather.city}</h3>
                <p className="text-gray-400">{weather.country}</p>
              </div>
              <img src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                alt={weather.description} className="w-16 h-16" />
            </div>
            <p className="text-6xl font-bold mb-2">{weather.temp}°C</p>
            <p className="text-gray-400 capitalize mb-6">{weather.description}</p>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-800 rounded-xl p-4 text-center">
                <p className="text-gray-400 text-sm">Feels like</p>
                <p className="text-xl font-semibold">{weather.feelsLike}°C</p>
              </div>
              <div className="bg-gray-800 rounded-xl p-4 text-center">
                <p className="text-gray-400 text-sm">Humidity</p>
                <p className="text-xl font-semibold">{weather.humidity}%</p>
              </div>
              <div className="bg-gray-800 rounded-xl p-4 text-center">
                <p className="text-gray-400 text-sm">Wind</p>
                <p className="text-xl font-semibold">{weather.wind} m/s</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}