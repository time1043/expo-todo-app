import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { createSettingsStyles } from '@/assets/styles/settings.style';
import DangerZone from '@/components/settings/DangerZone';
import Header from '@/components/settings/Header';
import Preferences from '@/components/settings/Preferences';
import ProgressStats from '@/components/settings/ProgressStats';
import useTheme from '@/hooks/useTheme';

export default function SettingsScreen() {
  const { colors } = useTheme();
  const styles = createSettingsStyles(colors);

  return (
    <LinearGradient colors={colors.gradients.background} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <Header />

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <ProgressStats />
          <Preferences />
          <DangerZone />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}
