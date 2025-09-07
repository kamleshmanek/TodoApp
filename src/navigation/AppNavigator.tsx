import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Image, StatusBar, useColorScheme } from "react-native";
import { tabBarOptions } from "./styles";
import type { RootTabParamList } from "./types";
import { Todo } from "../components/TodoItem";
import images from "../theme/images";

// Create a custom hook to use the TodoContext
export const useTodo = () => {
  const context = React.useContext(TodoContext);
  if (context === undefined) {
    throw new Error("useTodo must be used within a TodoProvider");
  }
  return context;
};

// Create a context to manage todos state
interface TodoContextType {
  todos: Todo[];
  addTodo: (text: string, date?: string) => void;
  toggleComplete: (id: string) => void;
  updateTodo: (id: string, text: string, date?: string) => void;
  deleteTodo: (id: string) => void;
}

export const TodoContext = React.createContext<TodoContextType | undefined>(
  undefined
);

// Lazy load the screens to prevent circular dependencies
const TodoListScreen = React.lazy(
  () => import("../screens/TodoListScreen/TodoListScreen")
);
const AddTodoScreen = React.lazy(
  () => import("../screens/AddTodoScreen/AddTodoScreen")
);
const CalendarScreen = React.lazy(
  () => import("../screens/CalendarScreen/CalendarScreen")
);

const Tab = createBottomTabNavigator<RootTabParamList>();

const AppNavigator: React.FC = () => {
  const isDarkMode = useColorScheme() === "dark";
  const [todos, setTodos] = React.useState<Todo[]>([]);

  const addTodo = (text: string, date?: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      date,
    };
    setTodos([...todos, newTodo]);
  };

  const toggleComplete = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const updateTodo = (id: string, text: string, date?: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text, date: date || todo.date } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const todoContextValue = {
    todos,
    addTodo,
    toggleComplete,
    updateTodo,
    deleteTodo,
  };

  return (
    <TodoContext.Provider value={todoContextValue}>
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
        <NavigationContainer>
          <React.Suspense fallback={null}>
            <Tab.Navigator screenOptions={tabBarOptions(isDarkMode)}>
              <Tab.Screen
                name="TodoList"
                options={{
                  title: "Todo List",
                  tabBarIcon: ({ color, size }) => (
                    <Image
                      source={images.list}
                      style={{ width: size, height: size, tintColor: color }}
                    />
                  ),
                }}
              >
                {() => (
                  <TodoListScreen
                    todos={todos}
                    onToggleComplete={toggleComplete}
                    onEdit={(todo) => {
                      // Handle edit navigation here
                    }}
                    onDelete={deleteTodo}
                  />
                )}
              </Tab.Screen>
              <Tab.Screen
                name="AddTodo"
                options={{
                  title: "Add Todo",
                  tabBarIcon: ({ color, size }) => (
                    <Image
                      source={images.add}
                      style={{ width: size, height: size, tintColor: color }}
                    />
                  ),
                }}
              >
                {() => <AddTodoScreen onAddTodo={addTodo} />}
              </Tab.Screen>
              <Tab.Screen
                name="Calendar"
                options={{
                  title: "Calendar",
                  tabBarIcon: ({ color, size }) => (
                    <Image
                      source={images.calendar}
                      style={{ width: size, height: size, tintColor: color }}
                    />
                  ),
                }}
              >
                {() => <CalendarScreen />}
              </Tab.Screen>
            </Tab.Navigator>
          </React.Suspense>
        </NavigationContainer>
      </SafeAreaProvider>
    </TodoContext.Provider>
  );
};

export default AppNavigator;
