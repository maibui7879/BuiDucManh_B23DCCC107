import { useState } from 'react';
import {
  View,
  TextInput,
  Pressable,
  FlatList,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CongViec() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState<{ text: string; done: boolean }[]>([]);

  const addTask = () => {
    if (task.trim() !== '') {
      setTasks([...tasks, { text: task, done: false }]);
      setTask('');
    }
  };

  const removeTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleDone = (index: number) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    setTasks(newTasks);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Công việc mới"
          value={task}
          onChangeText={setTask}
          placeholderTextColor="#aaa"
        />
        <Pressable
          style={({ pressed }) => [styles.addButton, pressed && styles.buttonPressed]}
          onPress={addTask}
        >
          <Text style={styles.buttonText}>Thêm</Text>
        </Pressable>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(_, i) => i.toString()}
        contentContainerStyle={{ paddingBottom: 50 }}
        renderItem={({ item, index }) => (
          <View style={styles.taskCard}>
            <TouchableOpacity
              onPress={() => toggleDone(index)}
              style={{ flexDirection: 'row', alignItems: 'center' }}
            >
              <Ionicons
                name={item.done ? 'checkmark-circle' : 'ellipse-outline'}
                size={22}
                color={item.done ? '#4CAF50' : '#aaa'}
                style={{ marginRight: 10 }}
              />
              <Text
                style={[
                  styles.taskText,
                  item.done && { textDecorationLine: 'line-through', color: '#888' },
                ]}
              >
                {item.text}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => removeTask(index)}>
              <Ionicons name="trash" size={22} color="red" />
            </TouchableOpacity>
          </View>
        )}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9', padding: 20 },
  inputRow: { flexDirection: 'row', marginBottom: 15 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  addButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
    shadowColor: '#007AFF',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  buttonPressed: {
    backgroundColor: '#005BBB',
    transform: [{ scale: 0.97 }],
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  taskCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  taskText: { fontSize: 16, color: '#333' },
});
