export type RootTabParamList = {
  TodoList: undefined;
  AddTodo: undefined;
  Calendar: undefined;
};

export type RootStackParamList = {
  TodoList: undefined;
  AddTodo: undefined;
  EditTodo: { todo: { id: string; text: string; completed: boolean } };
};
