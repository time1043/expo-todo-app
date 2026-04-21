import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Text, View } from 'react-native';

import { createSettingsStyles } from '@/assets/styles/settings.style';
import useTheme from '@/hooks/useTheme';

export default function Header() {
  const { colors } = useTheme();
  const styles = createSettingsStyles(colors);

  return (
    <View style={styles.header}>
      <View style={styles.titleContainer}>
        <LinearGradient colors={colors.gradients.primary} style={styles.iconContainer}>
          <Ionicons name="settings" size={28} color="#ffffff" />
        </LinearGradient>
        <Text style={styles.title}>Settings</Text>
      </View>
    </View>
  );
}
