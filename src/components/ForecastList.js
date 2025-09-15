import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

const ForecastList = ({ items }) => {
  if (!items || items.length === 0) return null;

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ padding: 8 }}>
      {items.map((it) => {
        const iconUrl = `http://openweathermap.org/img/wn/${it.weather.icon}@2x.png`;
        return (
          <View key={it.date} style={styles.item}>
            <Text style={styles.date}>{new Date(it.date).toLocaleDateString()}</Text>
            <Image source={{ uri: iconUrl }} style={styles.icon} />
            <Text style={styles.temp}>{Math.round(it.temp)}°C</Text>
            <Text style={styles.desc}>{it.weather.description}</Text>
          </View>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  item: {
    width: 140,
    padding: 10,
    marginRight: 10,
    borderRadius: 10,
    backgroundColor: '#ffffff10',
    alignItems: 'center'
  },
  date: { color: '#fff', fontSize: 13, marginBottom: 6 },
  icon: { width: 60, height: 60 },
  temp: { color: '#fff', fontSize: 20, fontWeight: '700' },
  desc: { color: '#ddd', fontSize: 12, textAlign: 'center' }
});

export default ForecastList;
