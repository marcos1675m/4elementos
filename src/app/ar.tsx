
import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function Index() {
  return (
    <View style={styles.container}>
      <Ionicons name="cloud-outline" size={72} color="#38BDF8" />
      <Text style={styles.title}>TO SEM AR</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginTop: 16,
    color: '#0369A1',
    fontSize: 22,
    fontWeight: '700',
  },
});