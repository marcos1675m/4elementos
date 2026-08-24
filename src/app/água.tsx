
import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function Index() {
  return (
    <View style={styles.container}>
      <Ionicons name="water-outline" size={72} color="#0284C7" />
      <Text style={styles.title}>ÁGUA GELADINHA</Text>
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
    color: '#075985',
    fontSize: 22,
    fontWeight: '700',
  },
});