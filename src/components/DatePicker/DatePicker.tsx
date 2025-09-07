import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ViewStyle,
  TextStyle,
  Platform,
  Modal,
  TouchableWithoutFeedback,
  StyleProp,
} from 'react-native';
import DateTimePicker, {
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import { format } from 'date-fns';
import { colors } from '../../theme/colors';
import images from '../../theme/images';

type DatePickerMode = 'date' | 'time' | 'datetime';
type DisplayMode = 'default' | 'spinner' | 'clock' | 'calendar';

interface DatePickerProps {
  selectedDate: Date | null;
  onDateChange: (date: Date | null) => void;
  label: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  buttonStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  minimumDate?: Date;
  maximumDate?: Date;
  mode?: DatePickerMode;
  display?: DisplayMode;
}

const DatePicker: React.FC<DatePickerProps> = ({
  selectedDate,
  onDateChange,
  label,
  placeholder = 'Select a date',
  required = false,
  error,
  style,
  labelStyle,
  buttonStyle: buttonStyleProp,
  textStyle: textStyleProp,
  mode = 'date',
  display = Platform.OS === 'ios' ? 'spinner' : 'default',
  minimumDate: minimumDateProp,
  maximumDate,
}) => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const isIOS = Platform.OS === 'ios';
  const today = useMemo(() => new Date(), []);
  const minimumDate = useMemo(
    () =>
      minimumDateProp ||
      new Date(today.getFullYear(), today.getMonth(), today.getDate()),
    [today, minimumDateProp],
  );

  const handleDateChange = useCallback(
    (event: DateTimePickerEvent, selectedDate?: Date) => {
      if (isIOS) return; // iOS handles date changes differently

      setShowDatePicker(false);
      if (selectedDate) {
        onDateChange(selectedDate);
      }
    },
    [isIOS, onDateChange],
  );

  const handleIOSDateChange = useCallback(
    (event: DateTimePickerEvent, selectedDate?: Date) => {
      if (selectedDate) {
        onDateChange(selectedDate);
      }
    },
    [onDateChange],
  );

  const handleOpenPicker = useCallback(() => setShowDatePicker(true), []);
  const handleClosePicker = useCallback(() => setShowDatePicker(false), []);

  const formattedDate = useMemo(
    () => (selectedDate ? format(selectedDate, 'MMM d, yyyy') : placeholder),
    [selectedDate, placeholder],
  );

  const buttonStyle = useMemo(
    () => [
      styles.button,
      selectedDate && { backgroundColor: `${colors.primary}20` },
      error && !selectedDate && styles.errorBorder,
      buttonStyleProp,
    ],
    [selectedDate, error, buttonStyleProp],
  );

  const textStyle = useMemo(
    () => [
      styles.text,
      { color: selectedDate ? colors.primary : colors.text.secondary },
      textStyleProp,
    ],
    [selectedDate, textStyleProp],
  );

  return (
    <View style={[styles.container, style]}>
      {label && (
        <Text style={[styles.label, labelStyle]}>
          {label}
          {required && <Text style={styles.required}> *</Text>}
        </Text>
      )}

      <TouchableOpacity
        style={buttonStyle}
        onPress={handleOpenPicker}
        activeOpacity={0.7}
        accessibilityLabel={label}
        accessibilityRole="button"
      >
        <Image
          source={images.calendar}
          style={styles.icon}
          resizeMode="contain"
          accessibilityIgnoresInvertColors
        />
        <Text style={textStyle} numberOfLines={1}>
          {formattedDate}
        </Text>
      </TouchableOpacity>

      {error && !selectedDate && <Text style={styles.errorText}>{error}</Text>}

      {showDatePicker &&
        (isIOS ? (
          <Modal
            transparent
            animationType="fade"
            visible={showDatePicker}
            onRequestClose={handleClosePicker}
            statusBarTranslucent
          >
            <TouchableWithoutFeedback onPress={handleClosePicker}>
              <View style={styles.modalOverlay} />
            </TouchableWithoutFeedback>
            <View style={styles.modalContent}>
              <View style={styles.header}>
                <TouchableOpacity onPress={handleClosePicker}>
                  <Text style={styles.cancelButton}>Cancel</Text>
                </TouchableOpacity>
                <Text style={styles.title}>Select Date</Text>
                <TouchableOpacity onPress={handleClosePicker}>
                  <Text style={styles.doneButton}>Done</Text>
                </TouchableOpacity>
              </View>
              <DateTimePicker
                value={selectedDate || today}
                mode={mode}
                display={display}
                onChange={handleIOSDateChange}
                minimumDate={minimumDate}
                maximumDate={maximumDate}
                themeVariant="light"
                style={styles.iosPicker}
              />
            </View>
          </Modal>
        ) : (
          <DateTimePicker
            value={selectedDate || today}
            mode={mode}
            display={display}
            onChange={handleDateChange}
            minimumDate={minimumDate}
            maximumDate={maximumDate}
          />
        ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: colors.text.primary,
    fontWeight: '500',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.input.background,
    height: 48,
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 8,
    tintColor: colors.primary,
  },
  text: {
    flex: 1,
    fontSize: 16,
  },
  required: {
    color: colors.error,
  },
  errorText: {
    color: colors.error,
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  errorBorder: {
    borderColor: colors.error,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  cancelButton: {
    color: colors.text.secondary,
    fontSize: 16,
  },
  doneButton: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  iosPicker: {
    height: 200,
    width: '100%',
  },
});

export default DatePicker;
