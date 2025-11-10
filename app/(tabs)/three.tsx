import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function DoiMau() {
  const [color, setColor] = useState('#FF6347');

  const randomColor = () => {
    const c = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    setColor(c.toUpperCase());
  };

  return (
    <View style={styles.outerContainer}>
      <View style={styles.container}>
        <Text style={styles.title}>Đổi màu ngẫu nhiên</Text>

        <View style={[styles.colorBox, { backgroundColor: color }]}>
          <Text style={styles.colorText}>{color}</Text>
        </View>

        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={randomColor}
        >
          <Text style={styles.buttonText}>Đổi màu</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    width: 250,
    padding: 20,
    borderRadius: 20,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#007AFF',
  },
  colorBox: {
    width: 200,
    height: 200,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  colorText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  button: {
    width: 200, // rộng bằng chiều dài ô màu
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 12,
    shadowColor: '#007AFF',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
    alignItems: 'center',
  },
  buttonPressed: {
    backgroundColor: '#005BBB',
    transform: [{ scale: 0.97 }],
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
