



import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function MenuCard({ name, price, details, onPress }) {

  return (
    <View style={styles.card}>

      <Text style={styles.name}>{name}</Text>

      <Text style={styles.price}>Rs. {price}</Text>

      <Text style={styles.details}>
        {details || 'No details yet'}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={onPress}
      >
        <Text style={styles.buttonText}>
          Add to Order
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  price: {
    fontSize: 16,
    color: 'green',
    marginTop: 5,
  },

  details: {
    fontSize: 14,
    color: 'gray',
    marginTop: 5,
  },

  button: {
    backgroundColor: '#287A55',
    padding: 10,
    borderRadius: 8,
    marginTop: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },

});
