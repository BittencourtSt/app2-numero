import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import RandomNumber from './src/components/RandomNumber';

export default function App() {
  return (
    <View style={styles.container}>
      <RandomNumber min={1} max={100} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});