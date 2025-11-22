import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import ToDoForm from './components/ToDoForm';
import ToDoList from './components/ToDoList';
import { Task } from './types';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (taskText: string): boolean => {
    // Check for empty task
    if (!taskText.trim()) {
      Alert.alert('Error', 'Task cannot be empty!');
      return false;
    }
    
    // Check for duplicate tasks
    if (tasks.some(task => task.text.toLowerCase() === taskText.trim().toLowerCase())) {
      Alert.alert('Error', 'This task already exists!');
      return false;
    }
    
    // Add new task with unique ID
    const newTask: Task = {
      id: Date.now().toString(),
      text: taskText.trim(),
      completed: false
    };
    
    setTasks([...tasks, newTask]);
    return true;
  };

  const removeTask = (index: number) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ToDoForm addTask={addTask} />
      </View>
      <View style={styles.listContainer}>
        <ToDoList 
          tasks={tasks} 
          removeTask={removeTask} 
          toggleTask={toggleTask} 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 50,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  listContainer: {
    flex: 1,
  },
});
