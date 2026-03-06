import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet } from 'react-native'; // Add ScrollView
import ToDoList from './Components/ToDoList';
import ToDoForm from './Components/ToDoForm';

export default function Index() {
  const tasks = ['Do laundry', 'Go to gym', 'Walk dog'];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <ToDoList tasks={tasks} />
        <ToDoForm />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ebeaea',
  },
});