import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useTodo } from '../../navigation/AppNavigator';
import { Todo } from '../../components/TodoItem';
import { colors } from '../../theme/colors';

const CalendarScreen: React.FC = () => {
  const { todos } = useTodo();
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [markedDates, setMarkedDates] = useState<{[date: string]: any}>({});

  // Mark dates that have todos
  React.useEffect(() => {
    const marked: {[date: string]: any} = {};
    todos.forEach(todo => {
      if (todo.date) {
        marked[todo.date] = { marked: true, dotColor: todo.completed ? colors.primary : colors.error };
      }
    });
    setMarkedDates(marked);
  }, [todos]);

  const filteredTodos = todos.filter(
    todo => todo.date === selectedDate
  );

  const renderTodoItem = ({ item }: { item: Todo }) => (
    <View style={styles.todoItem}>
      <Text style={[styles.todoText, item.completed && styles.completedTodo]}>
        {item.text}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Calendar
        current={selectedDate}
        onDayPress={(day) => setSelectedDate(day.dateString)}
        markedDates={{
          ...markedDates,
          [selectedDate]: {
            ...markedDates[selectedDate],
            selected: true,
            selectedColor: colors.primary,
          },
        }}
        theme={{
          selectedDayBackgroundColor: colors.primary,
          todayTextColor: colors.primary,
          arrowColor: colors.primary,
        }}
      />
      <View style={styles.todosContainer}>
        <Text style={styles.sectionTitle}>
          Tasks for {new Date(selectedDate).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </Text>
        <FlatList
          data={filteredTodos}
          renderItem={renderTodoItem}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No tasks for this day</Text>
          }
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  todosContainer: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: colors.text.primary,
  },
  todoItem: {
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  todoText: {
    fontSize: 16,
    color: colors.text.primary,
    flex: 1,
  },
  completedTodo: {
    textDecorationLine: 'line-through',
    color: colors.text.disabled,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.text.secondary,
    marginTop: 20,
  },
});

export default CalendarScreen;
