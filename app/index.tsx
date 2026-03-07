import React, { useState } from 'react'; // Added useState here
import { SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import ToDoList from './Components/ToDoList';
import ToDoForm from './Components/ToDoForm';

export default function Index() {
  // Part A: Use the useState hook to define a state variable
  const [tasks] = useState<string[]>([
    'Do laundry', 
    'Go to gym', 
    'Walk dog'
  ]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Part B: Pass tasks using props */}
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