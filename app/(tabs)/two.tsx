import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';

export default function TinhDiem() {
  const [toan, setToan] = useState('');
  const [ly, setLy] = useState('');
  const [hoa, setHoa] = useState('');
  const [diemTB, setDiemTB] = useState<number | null>(null);

  const tinhDiem = () => {
    const avg = (Number(toan) + Number(ly) + Number(hoa)) / 3;
    setDiemTB(Number(avg.toFixed(2)));
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.title}>Tính điểm trung bình</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Điểm Toán</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={toan}
          onChangeText={setToan}
          placeholder="Nhập điểm Toán"
          placeholderTextColor="#aaa"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Điểm Lý</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={ly}
          onChangeText={setLy}
          placeholder="Nhập điểm Lý"
          placeholderTextColor="#aaa"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Điểm Hóa</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={hoa}
          onChangeText={setHoa}
          placeholder="Nhập điểm Hóa"
          placeholderTextColor="#aaa"
        />
      </View>

      <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]} onPress={tinhDiem}>
        <Text style={styles.buttonText}>Tính điểm</Text>
      </Pressable>

      {diemTB !== null && (
        <View style={styles.resultContainer}>
          <Text style={styles.result}>Điểm trung bình: {diemTB}</Text>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    justifyContent: 'center',
    padding: 25,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
    textAlign: 'center',
    marginBottom: 25,
  },
  inputGroup: {
    marginVertical: 10,
  },
  label: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#007AFF',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonPressed: {
    backgroundColor: '#005BBB',
    transform: [{ scale: 0.97 }],
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
  resultContainer: {
    marginTop: 30,
    padding: 15,
    borderRadius: 12,
    backgroundColor: '#FFF5EE',
    shadowColor: '#FF4500',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  result: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FF4500',
    textAlign: 'center',
  },
});
