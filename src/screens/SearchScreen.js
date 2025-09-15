import React, { useState } from 'react';
import { View, TextInput, Button, ActivityIndicator, StyleSheet, Text } from 'react-native';
import WeatherCard from '../components/WeatherCard';
import ForecastList from '../components/ForecastList';
import { getCurrentWeatherByCity, get5DayForecastByCity } from '../api/openWeather';
import { groupForecastByDay } from '../utils/helpers';

const SearchScreen = () => {
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  const searchCity = async () => {
    if (!q.trim()) {
      alert('Please enter a city name.');
      return;
    }
    setLoading(true);
    try {
      const cur = await getCurrentWeatherByCity(q);
      const fc = await get5DayForecastByCity(q);
      setWeather(cur);
      setForecast(groupForecastByDay(fc).slice(0, 5));
    } catch (err) {
      alert('City not found or API error.');
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Search City</Text>
      <TextInput
        placeholder="Enter city (e.g., London)"
        placeholderTextColor="#aaa"
        value={q}
        onChangeText={setQ}
        style={styles.input}
      />
      <Button title="Search" onPress={searchCity} />
      {loading && <ActivityIndicator style={{ marginTop: 20 }} />}
      {weather && (
        <>
          <WeatherCard weatherData={weather} />
          <Text style={styles.section}>5-Day Forecast</Text>
          <ForecastList items={forecast} />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#11121a', paddingTop: 50, paddingHorizontal: 16 },
  title: { color: '#fff', fontSize: 20, marginBottom: 12, fontWeight: '700' },
  input: { backgroundColor: '#00000030', color: '#fff', padding: 10, borderRadius: 8, marginBottom: 12 },
  section: { color: '#fff', marginTop: 16, fontSize: 16, fontWeight: '600' }
});

export default SearchScreen;
