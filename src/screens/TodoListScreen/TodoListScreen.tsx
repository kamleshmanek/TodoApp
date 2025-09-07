import React from 'react';
import { View, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/types';
import TodoList from '../../components/TodoList';
import { Todo } from '../../components/TodoItem';
import { styles } from './styles';

type TodoListScreenNavigationProp = StackNavigationProp<RootStackParamList, 'TodoList'>;

interface TodoListScreenProps {
  todos: Todo[];
  onToggleComplete: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

const TodoListScreen: React.FC<TodoListScreenProps> = ({
  todos,
  onToggleComplete,
  onEdit,
  onDelete,
}) => {
  const navigation = useNavigation<TodoListScreenNavigationProp>();

  const handleEdit = (todo: Todo) => {
    navigation.navigate('EditTodo', { todo });
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Todo',
      'Are you sure you want to delete this todo?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onDelete(id),
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={styles.container}>
      <TodoList
        todos={todos}
        onToggleComplete={onToggleComplete}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </View>
  );
};


export default TodoListScreen;
