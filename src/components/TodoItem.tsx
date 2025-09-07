import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { styles } from "./styles/TodoItem.styles";
import { colors } from "../theme/colors";
import images from "../theme/images";

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  date?: string; // Format: YYYY-MM-DD
}

interface TodoItemProps {
  item: Todo;
  onToggleComplete: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({
  item,
  onToggleComplete,
  onEdit,
  onDelete,
}) => {
  const [title, description = ""] = item.text.split("\n");

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => onToggleComplete(item.id)}
      >
        <Image
          source={
            item.completed ? images.checkBoxChecked : images.checkBoxUnchecked
          }
          style={styles.checkbox}
        />
      </TouchableOpacity>

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text
            style={[styles.title, item.completed && styles.titleCompleted]}
            numberOfLines={1}
          >
            {title}
          </Text>
          {item.date && (
            <Text style={styles.dateText}>
              {new Date(item.date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </Text>
          )}
        </View>
        {description ? (
          <Text
            style={[
              styles.description,
              item.completed && styles.descriptionCompleted,
            ]}
            numberOfLines={1}
          >
            {description}
          </Text>
        ) : null}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => onEdit(item)}
        >
          <Image source={images.edit} style={styles.checkbox} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => onDelete(item.id)}
        >
          <Image
            source={images.delete}
            style={styles.checkbox}
            tintColor={colors.error}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TodoItem;
