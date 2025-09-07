import { StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { colors } from '../../theme/colors';

interface Styles {
  container: ViewStyle;
  input: ViewStyle & { color: string; fontSize: number };
  inputFocused: ViewStyle;
  descriptionInput: ViewStyle;
  button: ViewStyle;
  buttonText: TextStyle;
  addButton: ViewStyle;
  hintContainer: ViewStyle;
  hintIcon: TextStyle;
  hintText: TextStyle;
  label: TextStyle;
  required: TextStyle;
  errorText: TextStyle;
  dateButton: ViewStyle;
  dateIcon: ViewStyle;
  dateContainer: ViewStyle;
  dateButtonText: TextStyle;
  dateText: TextStyle;
}

export const styles: Styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: colors.input.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 16,
    fontSize: 16,
    backgroundColor: colors.input.background,
    color: colors.text.primary,
  },
  inputFocused: {
    borderColor: colors.input.focused,
    backgroundColor: colors.background,
  },
  descriptionInput: {
    height: 120,
    textAlignVertical: 'top',
    paddingTop: 12,
  },
  button: {
    backgroundColor: colors.button.primary,
    borderRadius: 8,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: colors.button.text,
    fontSize: 16,
    fontWeight: '600',
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    alignSelf: 'flex-start',
  },
  hintContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    padding: 12,
    backgroundColor: colors.hint.background,
    borderRadius: 8,
  },
  hintIcon: {
    marginRight: 8,
    color: colors.hint.text,
  },
  hintText: {
    flex: 1,
    color: colors.hint.text,
    fontSize: 14,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: colors.text.primary,
    fontWeight: '500',
  },
  required: {
    color: colors.error,
  },
  errorText: {
    color: colors.error,
    fontSize: 14,
    marginTop: 4,
    marginLeft: 4,
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    padding: 10,
    backgroundColor: colors.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dateIcon: {
    marginRight: 8,
  },
  dateContainer: {
    marginBottom: 16,
  },
  dateButtonText: {
    color: colors.text.primary,
    fontSize: 16,
    marginLeft: 8,
  },
  dateText: {
    color: colors.text.primary,
    fontSize: 14,
  },
});
