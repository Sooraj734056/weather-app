import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const WeatherCard = ({ weatherData }) => {
  if (!weatherData) return null;
  const icon = weatherData.weather[0].icon;
  const iconUrl = `http://openweathermap.org/img/wn/${icon}@4x.png`;

  return (
    <View style={styles.card}>
      <Text style={styles.city}>{weatherData.name}, {weatherData.sys?.country}</Text>
      <Image source={{ uri: iconUrl }} style={styles.icon} />
      <Text style={styles.temp}>{Math.round(weatherData.main.temp)}°C</Text>
      <Text style={styles.desc}>{weatherData.weather[0].description}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    padding: 18,
    borderRadius: 12,
    backgroundColor: '#ffffff10',
    margin: 12,
  },
  city: { fontSize: 18, color: '#fff', marginBottom: 6, fontWeight: '600' },
  icon: { width: 120, height: 120 },
  temp: { fontSize: 36, color: '#fff', fontWeight: '700' },
  desc: { fontSize: 16, color: '#fff', textTransform: 'capitalize' },
});

export default WeatherCard;
