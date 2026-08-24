
import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function Index() {
  return (
    <View style={styles.container}>
      <Ionicons name="diamond-outline" size={72} color="#78716C" />
      <Text style={styles.title}>PEDRA DURONA</Text>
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
    color: '#44403C',
    fontSize: 22,
    fontWeight: '700',
  },
});