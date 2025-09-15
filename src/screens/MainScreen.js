import React, { useEffect, useState } from 'react';
import { View, Text, Button, ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native';
import * as Location from 'expo-location';
import WeatherCard from '../components/WeatherCard';
import ForecastList from '../components/ForecastList';
import { getCurrentWeatherByCoords, get5DayForecastByCoords } from '../api/openWeather';
import { groupForecastByDay } from '../utils/helpers';

const MainScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(true);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  useEffect(() => {
    fetchWeatherByLocation();
  }, []);

  const fetchWeatherByLocation = async () => {
    setLoading(true);
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        alert('Location permission denied. Use Search instead.');
        setLoading(false);
        return;
      }
      const loc = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = loc.coords;
      const current = await getCurrentWeatherByCoords(latitude, longitude);
      const fc = await get5DayForecastByCoords(latitude, longitude);
      setWeather(current);
      setForecast(groupForecastByDay(fc).slice(0, 5));
    } catch (err) {
      alert('Error fetching weather.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>WeatherApp</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Search')}>
          <Text style={styles.searchBtn}>Search City</Text>
        </TouchableOpacity>
      </View>

      {loading ? <ActivityIndicator size="large" color="#fff" style={{ marginTop: 60 }} />
      : (
        <>
          <WeatherCard weatherData={weather} />
          <Text style={styles.sectionTitle}>5-Day Forecast</Text>
          <ForecastList items={forecast} />
          <View style={{ padding: 12 }}>
            <Button title="Refresh Location Weather" onPress={fetchWeatherByLocation} />
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#11121a', paddingTop: 50 },
  title: { color: '#fff', fontSize: 22, fontWeight: '700' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16 },
  searchBtn: { color: '#50c878', fontSize: 16, fontWeight: '600' },
  sectionTitle: { color: '#fff', marginLeft: 12, marginTop: 18, fontSize: 16, fontWeight: '600' }
});

export default MainScreen;
