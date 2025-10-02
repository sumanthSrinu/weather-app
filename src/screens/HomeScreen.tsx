import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  Linking,
  ScrollView,
  Alert,
  ActivityIndicator
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWeatherRequest } from '../redux/weather/actions';
import { fetchNewsRequest } from '../redux/news/actions';
import SettingsScreen from './SettingsScreen';
import Geolocation from 'react-native-geolocation-service';

const HomeScreen = () => {
  const [location, setLocation] = useState({
    latitude: 13.6288,
    longitude: 79.4192
  });
  const [settingsPage, setSettingsPage] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasTriedLocation, setHasTriedLocation] = useState(false);

  const dispatch = useDispatch();
  const weather = useSelector((state: any) => state.weather?.data?.weather);
  const forecast = useSelector((state: any) => state.weather?.data?.forecast);
  const news = useSelector((state: any) => state.news);
  const settings = useSelector((state: any) => state.settings);
  const newsArticles = news.data?.articles || [];
  console.log(settings?.units, 'settings inhome')


  useEffect(() => {
    initializeLocation();
  }, [settings.units]);



  const initializeLocation = () => {
    setIsLoading(true);
    
    Geolocation.getCurrentPosition(
      (position) => {
        console.log('Got current location:', position);
        const newLocation = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        setLocation(newLocation);
        dispatch(fetchWeatherRequest(
          newLocation.latitude,
          newLocation.longitude,
          settings.units || 'metric'
        ));
        setIsLoading(false);
        setHasTriedLocation(true);
      },
      (error) => {
        console.log('Location error:', error);
        
 
        if (error.code === 1) {
  
          Alert.alert(
            'Location Access',
            'To get weather for your current location, please enable location permissions in Settings.',
            [
              {
                text: 'Open Settings',
                onPress: () => Linking.openSettings(),
              },
              {
                text: 'Use Default Location',
                onPress: () => {
                  useDefaultLocation();
                },
                style: 'cancel'
              },
            ]
          );
        } else {

          useDefaultLocation();
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000
      }
    );
  };

  const useDefaultLocation = () => {

    dispatch(fetchWeatherRequest(
      13.6288,
      79.4192,
      settings.units || 'metric'
    ));
    setIsLoading(false);
    setHasTriedLocation(true);
  };

  const retryLocation = () => {
    setIsLoading(true);
    initializeLocation();
  };

  // Fetch news based on weather
  useEffect(() => {
    if (weather) {
      const query = getWeatherBasedQuery(weather.main.temp, settings.units);
      dispatch(fetchNewsRequest(query));
    }
  }, [weather, settings.units]);

  const getWeatherBasedQuery = (temp: number, units: "metric" | "imperial") => {
    if (units === "imperial") {
      if (temp >= 86) return "fear";
      if (temp <= 68) return "depressing";
      return "happiness OR winning";
    } else {
      if (temp >= 30) return "fear";
      if (temp <= 20) return "depressing";
      return "happiness OR winning";
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <View style={[styles.container, { justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (settingsPage) {
    return <SettingsScreen onPress={() => setSettingsPage(false)} />;
  }


  const city = weather?.name ?? 'Unknown';
  const country = weather?.sys?.country ?? '';
  const temp = weather?.main?.temp ?? '--';
  const tempMin = weather?.main?.temp_min ?? '--';
  const tempMax = weather?.main?.temp_max ?? '--';
  const humidity = weather?.main?.humidity ?? '--';
  const description = weather?.weather?.[0]?.description ?? 'N/A';
  const icon = weather?.weather?.[0]?.icon ?? '01d';

  const dailyForecasts =
    forecast?.list?.reduce((acc: any, item: any) => {
      const date = item.dt_txt.split(' ')[0];
      if (!acc[date]) acc[date] = [];
      acc[date].push(item);
      return acc;
    }, {}) || {};

  const fiveDays = Object.keys(dailyForecasts)
    .slice(0, 5)
    .map(date => {
      const dayData = dailyForecasts[date];
      const temp = dayData[0]?.main?.temp;
      const description = dayData[0]?.weather?.[0]?.description;
      const icon = dayData[0]?.weather?.[0]?.icon;
      return { date, temp, description, icon };
    });

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => setSettingsPage(true)} style={styles.settingsButton}>
        <Image
          source={{
            uri: 'https://cdn-icons-png.flaticon.com/512/738/738853.png',
          }}
          style={styles.settingsIcon}
        />
      </TouchableOpacity>

    

      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Text style={styles.city}>
            {city}, {country}
          </Text>
          <Text style={styles.temp}>
            {temp}{settings.units === "metric" ? "°C" : "°F"}
          </Text>
          <Text style={styles.description}>{description}</Text>
          <Text style={styles.details}>
            Min: {tempMin}{settings.units === "metric" ? "°C" : "°F"} | Max: {tempMax}{settings.units === "metric" ? "°C" : "°F"}
          </Text>
          <Text style={styles.details}>Humidity: {humidity}%</Text>

          <Image
            style={styles.weatherIcon}
            source={{
              uri: `https://openweathermap.org/img/wn/${icon}@2x.png`,
            }}
          />

          <View style={styles.forecastContainer}>
            <FlatList
              horizontal={true}
              data={fiveDays}
              keyExtractor={item => item.date}
              renderItem={({ item }) => (
                <View style={styles.forecastItem}>
                  <Text style={styles.forecastDate}>{item.date}</Text>
                  <Image
                    source={{
                      uri: `https://openweathermap.org/img/wn/${item.icon}@2x.png`,
                    }}
                    style={styles.forecastIcon}
                  />
                  <Text style={styles.forecastTemp}>
                    {item.temp}{settings.units === "metric" ? "°C" : "°F"}
                  </Text>
                  <Text style={styles.forecastDesc}>{item.description}</Text>
                </View>
              )}
            />
          </View>

          <Text style={styles.newsTitle}>News</Text>

          <View style={styles.newsContainer}>
            <FlatList
              data={newsArticles}
              keyExtractor={item => item.url}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <View style={styles.newsItem}>
                  <Text style={styles.newsTitleText}>{item.title}</Text>
                  <Text style={styles.newsDescription}>{item.description}</Text>
                  <TouchableOpacity onPress={() => Linking.openURL(item.url)}>
                    <Text style={styles.readMore}>See more...</Text>
                  </TouchableOpacity>
                </View>
              )}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EDD3D3',
  },
  settingsButton: {
    alignSelf: 'flex-end',
    margin: 16,
    zIndex: 1,
  },
  settingsIcon: {
    height: 50,
    width: 50,
  },
  locationStatus: {
    backgroundColor: 'rgba(255,255,255,0.8)',
    padding: 10,
    marginHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  locationStatusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  retryText: {
    fontSize: 12,
    color: 'blue',
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    alignItems: 'center',
    padding: 16,
  },
  city: {
    fontSize: 28,
    fontWeight: '700',
  },
  temp: {
    fontSize: 48,
    fontWeight: '700',
    marginVertical: 8,
  },
  description: {
    fontSize: 20,
    fontStyle: 'italic',
    marginBottom: 8,
  },
  details: {
    fontSize: 16,
    marginBottom: 4,
  },
  weatherIcon: {
    width: 100,
    height: 100,
    marginTop: 16,
  },
  forecastContainer: {
    marginTop: 32,
    width: '100%',
  },
  forecastItem: {
    width: 140,
    alignItems: 'center',
    backgroundColor: '#C2C282',
    marginHorizontal: 5,
    paddingVertical: 10,
    borderRadius: 8,
  },
  forecastDate: {
    fontSize: 14,
    marginBottom: 5,
  },
  forecastIcon: {
    width: 50,
    height: 50,
    marginBottom: 5,
  },
  forecastTemp: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 5,
  },
  forecastDesc: {
    fontSize: 12,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  newsTitle: {
    fontSize: 24,
    fontWeight: '600',
    marginVertical: 25,
  },
  newsContainer: {
    width: '100%',
    // height: 300,
  },
  newsItem: {
    marginVertical: 10,
    padding: 10,
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderRadius: 8,
  },
  newsTitleText: {
    fontWeight: '700',
    fontSize: 17,
    marginBottom: 8,
  },
  newsDescription: {
    fontSize: 14,
    marginBottom: 8,
  },
  readMore: {
    color: 'blue',
  },
});

export default HomeScreen;