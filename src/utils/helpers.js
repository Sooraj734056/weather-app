export const groupForecastByDay = (forecastData) => {
  const days = {};
  forecastData.list.forEach(item => {
    const date = new Date(item.dt * 1000);
    const dayKey = date.toISOString().split('T')[0];
    if (!days[dayKey]) days[dayKey] = [];
    days[dayKey].push(item);
  });

  const result = Object.keys(days).map(dateStr => {
    const items = days[dateStr];
    let best = items.reduce((prev, cur) => {
      const prevHour = new Date(prev.dt * 1000).getHours();
      const curHour = new Date(cur.dt * 1000).getHours();
      return Math.abs(curHour - 12) < Math.abs(prevHour - 12) ? cur : prev;
    });
    return {
      date: dateStr,
      temp: best.main.temp,
      weather: best.weather[0],
    };
  });

  return result;
};
