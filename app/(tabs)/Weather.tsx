import { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
  ScrollView,
  FlatList,
  SafeAreaView // Thêm SafeAreaView để đảm bảo an toàn
} from "react-native";
import * as Location from "expo-location";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const API_KEY = "3f1acf6002bfd767c8a33c77debf03b0";

// Định nghĩa màu nền động (Chủ yếu để tạo cảm giác)
const weatherBackgrounds: { [key: string]: string } = {
  Clear: "#00BFFF", // Sky Blue
  Clouds: "#95A5A6", // Grey
  Rain: "#3498DB", // Blue Rain
  Drizzle: "#5DADE2", 
  Thunderstorm: "#34495E", // Dark Slate
  Snow: "#D6EAF8", // Light Ice
  Mist: "#BDC3C7", // Foggy Grey
  Smoke: "#7F8C8D",
  Haze: "#BDC3C7",
  Dust: "#C8A97F",
  Fog: "#BDC3C7",
  Sand: "#D2B48C",
  Ash: "#7F8C8D",
  Squall: "#5499C7",
  Tornado: "#212F3D",
  Default: "#A9D0F5"
};

// Định nghĩa màu cố định cho UI
const COLORS = {
    white: '#FFFFFF',
    darkText: '#333333',
    accentBlue: '#007AFF',
    lightGrey: '#EAEAEA',
    cardBackground: 'rgba(255, 255, 255, 0.9)', // Thẻ sáng nhẹ
};

// Component con để hiển thị chi tiết thời tiết (sử dụng grid)
const DetailItem = ({ iconName, value, label }: { iconName: any, value: string | number, label: string }) => (
    <View style={styles.detailItem}>
        <MaterialCommunityIcons name={iconName} size={28} color={COLORS.accentBlue} />
        <Text style={styles.detailText}>{value}</Text>
        <Text style={styles.detailLabel}>{label}</Text>
    </View>
);


export default function Weather() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState<any>(null);
  const [hourlyData, setHourlyData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [bgColor, setBgColor] = useState(weatherBackgrounds.Default);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Cần quyền truy cập vị trí!");
        return;
      }
      const location = await Location.getCurrentPositionAsync({});
      fetchWeatherByCoords(location.coords.latitude, location.coords.longitude);
    })();
  }, []);

  const fetchWeatherByCoords = async (lat: number, lon: number) => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      const data = await response.json();
      if (response.ok) {
        setWeatherData(data);
        setBgColor(weatherBackgrounds[data.weather[0].main] || weatherBackgrounds.Default);
        fetchHourlyWeather(lat, lon);
      } else {
        Alert.alert("Không lấy được dữ liệu thời tiết", data.message);
      }
    } catch (error) {
      Alert.alert("Lỗi khi lấy dữ liệu thời tiết");
      console.error(error);
    }
    setLoading(false);
  };

  const fetchWeatherByCity = async () => {
    if (!city.trim()) {
      Alert.alert("Vui lòng nhập tên thành phố");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      const data = await response.json();
      if (response.ok) {
        setWeatherData(data);
        setBgColor(weatherBackgrounds[data.weather[0].main] || weatherBackgrounds.Default);
        fetchHourlyWeather(data.coord.lat, data.coord.lon);
      } else {
        Alert.alert("Không lấy được dữ liệu thời tiết", data.message);
      }
    } catch (error) {
      Alert.alert("Lỗi khi lấy dữ liệu thời tiết");
      console.error(error);
    }
    setLoading(false);
  };

  const fetchHourlyWeather = async (lat: number, lon: number) => {
    try {
      // NOTE: Đổi API sang endpoint standard 'forecast' nếu không có quyền truy cập 'pro'
      const response = await fetch(
         `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      const data = await response.json();
      if (data.list) {
         // Lấy 8 mục đầu tiên (24 giờ tiếp theo nếu là 3h/lần)
         setHourlyData(data.list.slice(0, 8)); 
      }
    } catch (error) {
      console.error("Lỗi lấy hourly weather:", error);
    }
  };

  const getWeatherIcon = (icon: string) => `https://openweathermap.org/img/wn/${icon}@4x.png`;

  const formatHour = (dt: number) => {
    const date = new Date(dt * 1000);
    return `${date.getHours()}:00`;
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: bgColor }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
        <SafeAreaView style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={styles.container}>
                <Text style={styles.title}>DỰ BÁO THỜI TIẾT</Text>

                <View style={styles.searchContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Nhập tên thành phố"
                        placeholderTextColor="#888"
                        value={city}
                        onChangeText={setCity}
                        onSubmitEditing={fetchWeatherByCity}
                    />

                    <Pressable
                        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
                        onPress={fetchWeatherByCity}
                    >
                        <Text style={styles.buttonText}>TÌM KIẾM</Text>
                    </Pressable>
                </View>

                {loading && <ActivityIndicator size="large" color={COLORS.white} style={styles.loader} />}

                {weatherData && (
                    <>
                        <View style={styles.mainCard}>
                            {/* KHU VỰC CHÍNH: ICON & NHIỆT ĐỘ */}
                            <Text style={styles.city}>{weatherData.name}, {weatherData.sys?.country}</Text>
                            
                            <View style={styles.currentTempContainer}>
                                <Image 
                                    source={{ uri: getWeatherIcon(weatherData.weather[0].icon) }} 
                                    style={styles.icon} 
                                />
                                <View style={styles.tempGroup}>
                                    <Text style={styles.temp}>{Math.round(weatherData.main.temp)}°C</Text>
                                    <Text style={styles.status}>{weatherData.weather[0].description}</Text>
                                </View>
                            </View>

                            {/* CHI TIẾT THỜI TIẾT (GRID 2x2) */}
                            <View style={styles.detailsContainer}>
                                
                                <DetailItem iconName="water-outline" value={`${weatherData.main.humidity}%`} label="Độ ẩm" />
                                <DetailItem iconName="weather-windy" value={`${weatherData.wind.speed} m/s`} label="Gió" />
                                <DetailItem iconName="speedometer" value={`${weatherData.main.pressure} hPa`} label="Áp suất" />
                                <DetailItem iconName="thermometer-lines" value={`${Math.round(weatherData.main.feels_like)}°C`} label="Cảm giác" />
                            
                            </View>
                        </View>

                        {/* DỰ BÁO GIỜ */}
                        {hourlyData.length > 0 && (
                            <View style={styles.hourlySection}>
                                <Text style={styles.hourlyTitle}>Dự báo 24 giờ tới</Text>
                                <FlatList
                                    data={hourlyData}
                                    keyExtractor={(item) => item.dt.toString()}
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    renderItem={({ item }) => (
                                        <View style={styles.hourCard}>
                                            <Text style={styles.hourText}>{formatHour(item.dt)}</Text>
                                            <Image source={{ uri: getWeatherIcon(item.weather[0].icon) }} style={styles.hourIcon} />
                                            <Text style={styles.hourTemp}>{Math.round(item.main.temp)}°C</Text>
                                        </View>
                                    )}
                                />
                            </View>
                        )}
                    </>
                )}
            </ScrollView>
        </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
    container: { alignItems: "center", padding: 20, paddingTop: 40, paddingBottom: 50 },
    loader: { marginTop: 40 },

    title: { fontSize: 28, fontWeight: "800", color: COLORS.white, marginBottom: 20, textShadowColor: 'rgba(0, 0, 0, 0.2)', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 2 },
    
    searchContainer: {
        flexDirection: 'row',
        width: '100%',
        marginBottom: 20,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: COLORS.lightGrey,
        borderRadius: 14,
        paddingVertical: 14,
        paddingHorizontal: 16,
        fontSize: 16,
        backgroundColor: COLORS.white,
        marginRight: 10,
    },
    button: {
        backgroundColor: COLORS.accentBlue,
        paddingHorizontal: 20,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: 'center',
    },
    buttonPressed: { backgroundColor: "#005BBB", opacity: 0.9 },
    buttonText: { color: COLORS.white, fontSize: 16, fontWeight: "bold" },
    
    // Main Card
    mainCard: {
        width: "100%",
        marginTop: 25,
        padding: 25,
        borderRadius: 20,
        backgroundColor: COLORS.cardBackground, 
        shadowColor: "#000",
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 10,
    },
    city: { fontSize: 24, fontWeight: "bold", textAlign: "center", marginBottom: 15, color: COLORS.darkText },
    
    currentTempContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    icon: { width: 100, height: 100 },
    tempGroup: {
        marginLeft: 10,
        alignItems: 'flex-start',
    },
    temp: { fontSize: 60, fontWeight: "100", color: COLORS.accentBlue, lineHeight: 60 },
    status: { fontSize: 20, textAlign: "left", color: COLORS.darkText, marginTop: 5, textTransform: 'capitalize' },

    // Details Grid
    detailsContainer: { 
        flexDirection: "row", 
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginTop: 15,
        borderTopWidth: 1,
        borderTopColor: COLORS.lightGrey,
        paddingTop: 15,
    },
    detailItem: { 
        width: '45%', // 2 item/hàng
        alignItems: "flex-start", 
        paddingVertical: 10,
        paddingHorizontal: 5,
    },
    detailText: { fontSize: 18, fontWeight: "bold", color: COLORS.darkText, marginTop: 4 },
    detailLabel: { fontSize: 12, color: "#666", marginTop: 2 },
    
    // Hourly Forecast
    hourlySection: { 
        width: '100%', 
        marginTop: 30 
    },
    hourlyTitle: { fontSize: 20, fontWeight: "bold", color: COLORS.white, marginBottom: 15, textShadowColor: 'rgba(0, 0, 0, 0.2)', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 2 },
    hourCard: { 
        width: 100, 
        backgroundColor: COLORS.cardBackground, 
        marginRight: 12, 
        borderRadius: 16, 
        padding: 15, 
        alignItems: "center", 
        shadowColor: "#000", 
        shadowOpacity: 0.1, 
        shadowRadius: 5, 
        elevation: 5 
    },
    hourText: { fontSize: 14, color: COLORS.darkText, marginBottom: 5 },
    hourIcon: { width: 50, height: 50 },
    hourTemp: { fontSize: 18, fontWeight: "bold", color: COLORS.accentBlue, marginTop: 5 },
});