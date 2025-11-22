import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { ToDoFormProps } from '../types';

const ToDoForm: React.FC<ToDoFormProps> = ({ addTask }) => {
  const [taskText, setTaskText] = useState<string>('');

  const handleAddTask = () => {
    if (taskText.trim()) {
      const success = addTask(taskText);
      if (success) {
        setTaskText(''); // Clear input after successful addition
      }
    }
  };

  return (
    <View style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder='Add a new task...'
        onChangeText={(text: string) => setTaskText(text)}
        value={taskText}
        onSubmitEditing={handleAddTask}
        returnKeyType='done'
        placeholderTextColor='#999'
      />
      <Button 
        title='Add Task' 
        onPress={handleAddTask}
        color='#007AFF'
      />
    </View>
  );
};

const styles = StyleSheet.create({
  form: {
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
});

export default ToDoForm;
