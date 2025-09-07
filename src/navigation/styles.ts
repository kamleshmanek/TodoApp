import { StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export const styles = StyleSheet.create({
  tabBar: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    height: 60,
    paddingBottom: 8,
    paddingTop: 8,
  },
  header: {
    backgroundColor: colors.primary,
  },
  headerTitle: {
    color: colors.text.onPrimary,
  },
  tabBarLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  tabBarIcon: {
    marginBottom: -4,
  },
});

export const tabBarOptions = (isDarkMode: boolean) => ({
  activeTintColor: colors.primary,
  inactiveTintColor: colors.text.secondary,
  style: styles.tabBar,
  labelStyle: styles.tabBarLabel,
  iconStyle: styles.tabBarIcon,
  headerStyle: styles.header,
  headerTintColor: colors.background,
  headerTitleStyle: styles.headerTitle,
  tabBarActiveBackgroundColor: isDarkMode ? colors.text.primary : colors.background,
  tabBarInactiveBackgroundColor: isDarkMode ? colors.text.primary : colors.background,
});
