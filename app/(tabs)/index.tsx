import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { createHomeStyles } from '@/assets/styles/home.style';
import Header from '@/components/todos/Header';
import TodoInput from '@/components/todos/TodoInput';
import TodoList from '@/components/todos/TodoList';
import useTheme from '@/hooks/useTheme';

export default function Index() {
  const { colors } = useTheme();
  const styles = createHomeStyles(colors);

  return (
    <LinearGradient colors={colors.gradients.background} style={styles.container}>
      <StatusBar barStyle={colors.statusBarStyle} backgroundColor={colors.bg} />
      <SafeAreaView style={styles.safeArea}>
        <Header />
        <TodoInput />
        <TodoList />
      </SafeAreaView>
    </LinearGradient>
  );
}

// const createStyles = (colors: ColorScheme) => {
//   const styles = StyleSheet.create({
//     container: {
//       flex: 1,
//       justifyContent: 'center',
//       alignItems: 'center',
//       backgroundColor: colors.bg,
//     },
//     content: {
//       fontSize: 12,
//     },
//   });

//   return styles;
// };
