import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { styles } from './styles';
import { colors } from '../../theme/colors';
import DatePicker from '../../components/DatePicker/DatePicker';

interface AddTodoScreenProps {
  onAddTodo: (text: string, date?: string) => void;
}

const AddTodoScreen: React.FC<AddTodoScreenProps> = ({ onAddTodo }) => {
  const [inputText, setInputText] = useState('');
  const [isTitleFocused, setIsTitleFocused] = useState(false);
  const [isDescriptionFocused, setIsDescriptionFocused] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [showTitleError, setShowTitleError] = useState(false);
  const [showDateError, setShowDateError] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const descriptionInputRef = useRef<TextInput>(null);

  const handleAddTodo = () => {
    const isTitleValid = title.trim() !== '';
    const isDateValid = selectedDate !== null;

    setShowTitleError(!isTitleValid);
    setShowDateError(!isDateValid);

    if (!isTitleValid || !isDateValid) {
      return;
    }

    // Format date as YYYY-MM-DD
    const year = selectedDate.getFullYear();
    const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const day = String(selectedDate.getDate()).padStart(2, '0');
    const dateString = `${year}-${month}-${day}`;
    
    onAddTodo(`${title}${description ? '\n' + description : ''}`, dateString);
    setTitle('');
    setDescription('');
    setSelectedDate(null);
    setShowTitleError(false);
    setShowDateError(false);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.label}>
          Title <Text style={styles.required}>*</Text>
        </Text>
        <TextInput
          style={[
            styles.input,
            isTitleFocused && styles.inputFocused,
            !title && showTitleError && { borderColor: colors.error },
          ]}
          placeholder="Enter todo title"
          placeholderTextColor={colors.text.hint}
          value={title}
          onChangeText={setTitle}
          onFocus={() => setIsTitleFocused(true)}
          onBlur={() => setIsTitleFocused(false)}
          maxLength={100}
          returnKeyType="next"
          onSubmitEditing={() => descriptionInputRef.current?.focus()}
        />
        {!title && showTitleError && (
          <Text style={styles.errorText}>Title is required</Text>
        )}

        <Text style={styles.label}>Description</Text>
        <TextInput
          ref={descriptionInputRef}
          style={[
            styles.input,
            styles.descriptionInput,
            isDescriptionFocused && styles.inputFocused,
          ]}
          placeholder="Enter todo description (optional)"
          placeholderTextColor={colors.text.hint}
          value={description}
          onChangeText={setDescription}
          onFocus={() => setIsDescriptionFocused(true)}
          onBlur={() => setIsDescriptionFocused(false)}
          multiline
          textAlignVertical="top"
        />

        <DatePicker
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
          label="Due Date"
          placeholder="Select a due date"
          required={true}
          error={showDateError && !selectedDate ? 'Due date is required' : undefined}
        />

        <View style={styles.hintContainer}>
          <Icon
            name="lightbulb-outline"
            size={20}
            color={colors.hint.text}
            style={styles.hintIcon}
          />
          <Text style={styles.hintText}>
            Tip: Add a clear and concise title to make your todo more
            actionable.
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.button,
            !title && {
              opacity: 0.5,
              backgroundColor: colors.button.disabled,
            },
          ]}
          onPress={handleAddTodo}
          disabled={!title}
        >
          <Text style={[styles.buttonText, { color: colors.button.text }]}>
            Add Todo
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default AddTodoScreen;
