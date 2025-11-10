import { useState, useRef } from 'react';
import { View, Text, Image, TextInput, StyleSheet, Pressable, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import ViewShot, { captureRef } from 'react-native-view-shot';
import * as MediaLibrary from 'expo-media-library';

export default function DanhThiep() {
  const [name, setName] = useState('Nguyen Van A');
  const [job, setJob] = useState('React Native Developer');
  const [contact, setContact] = useState('email@example.com');
  const [avatar, setAvatar] = useState('https://i.pravatar.cc/150?img=12');

  const [editField, setEditField] = useState<null | 'name' | 'job' | 'contact'>(null);
  const [tempValue, setTempValue] = useState('');

  const cardRef = useRef<ViewShot>(null);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Cần quyền truy cập ảnh!');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });
    if (!result.canceled && result.assets[0].uri) {
      setAvatar(result.assets[0].uri);
    }
  };

  const startEdit = (field: 'name' | 'job' | 'contact', current: string) => {
    setEditField(field);
    setTempValue(current);
  };

  const saveEdit = () => {
    if (editField === 'name') setName(tempValue);
    if (editField === 'job') setJob(tempValue);
    if (editField === 'contact') setContact(tempValue);
    setEditField(null);
    setTempValue('');
  };

  const cancelEdit = () => {
    setEditField(null);
    setTempValue('');
  };

  const downloadCard = async () => {
    if (!cardRef.current) {
      Alert.alert('Card chưa sẵn sàng!');
      return;
    }

    const { status } = await MediaLibrary.requestPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Cần quyền truy cập thư viện ảnh để lưu danh thiếp!');
      return;
    }

    try {
      // Optional chaining để TS không báo lỗi
      const uri = await cardRef.current?.capture?.();
      if (!uri) {
        Alert.alert('Không thể tạo ảnh danh thiếp!');
        return;
      }
      await MediaLibrary.saveToLibraryAsync(uri);
      Alert.alert('Đã lưu danh thiếp vào thư viện ảnh!');
    } catch (error) {
      Alert.alert('Lưu thất bại!', String(error));
    }
  };

  const renderField = (field: 'name' | 'job' | 'contact', value: string) => {
    if (editField === field) {
      return (
        <View style={styles.editRow}>
          <TextInput
            style={styles.input}
            value={tempValue}
            onChangeText={setTempValue}
            autoFocus
          />
          <Pressable style={styles.iconButton} onPress={saveEdit}>
            <Ionicons name="checkmark-outline" size={24} color="#007AFF" />
          </Pressable>
          <Pressable style={styles.iconButton} onPress={cancelEdit}>
            <Ionicons name="close-outline" size={24} color="#007AFF" />
          </Pressable>
        </View>
      );
    } else {
      return (
        <Pressable onPress={() => startEdit(field, value)}>
          <Text style={styles[field]}>{value}</Text>
        </Pressable>
      );
    }
  };

  return (
    <View style={styles.container}>
      <ViewShot ref={cardRef} options={{ format: 'png', quality: 1 }}>
        <View style={styles.card}>
          <Pressable onPress={pickImage}>
            <Image source={{ uri: avatar }} style={styles.avatar} />
            <View style={styles.editIcon}>
              <Ionicons name="pencil-outline" size={20} color="#007AFF" />
            </View>
          </Pressable>

          {renderField('name', name)}
          {renderField('job', job)}
          {renderField('contact', contact)}

          <Text style={styles.note}>Nhấn vào ảnh hoặc thông tin để chỉnh sửa</Text>
        </View>
      </ViewShot>

      <Pressable style={styles.downloadButton} onPress={downloadCard}>
        <Ionicons name="download-outline" size={24} color="#007AFF" />
        <Text style={styles.downloadText}>Tải xuống</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f4f4f9', padding: 20 },
  card: {
    width: 300,
    alignItems: 'center',
    padding: 25,
    borderRadius: 20,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },
  avatar: { width: 110, height: 110, borderRadius: 55, marginBottom: 15 },
  editIcon: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 3,
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  name: { fontSize: 20, fontWeight: 'bold', marginVertical: 5 },
  job: { fontSize: 16, color: '#555', marginVertical: 5 },
  contact: { fontSize: 14, color: '#888', marginVertical: 5 },
  input: {
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 10,
    flex: 1,
    marginRight: 5,
    backgroundColor: '#fff',
    color: '#007AFF',
  },
  editRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 5 },
  iconButton: {
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 10,
    padding: 6,
    marginLeft: 5,
    backgroundColor: 'transparent',
  },
  note: { marginTop: 10, fontSize: 12, color: '#666', textAlign: 'center' },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 12,
    backgroundColor: 'transparent',
  },
  downloadText: { marginLeft: 8, color: '#007AFF', fontWeight: 'bold' },
});
