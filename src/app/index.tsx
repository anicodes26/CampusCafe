

import { useState } from 'react';

import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  View
} from 'react-native';

import MenuCard from '../components/MenuCard';

export default function HomeScreen() {

  const menuItems = [
    { id: '1', name: 'Chicken Burger', price: 250, details: 'Fresh chicken burger' },
    { id: '2', name: 'Pizza', price: 300, details: 'Cheese pizza' },
    { id: '3', name: 'Sandwich', price: 180 },
    { id: '4', name: 'French Fries', price: 120 },
    { id: '5', name: 'Cold Coffee', price: 200, details: 'Chilled coffee' },
  ];

  // State variables
  const [itemCount, setItemCount] = useState(0);
  const [total, setTotal] = useState(0);

  // Add item to order
  const handleAddItem = (price) => {
    setItemCount(itemCount + 1);
    setTotal(total + price);
  };

  // Clear order
  const handleClear = () => {
    setItemCount(0);
    setTotal(0);
  };

  return (

    <View style={styles.container}>

      <Text style={styles.heading}>
        Campus Cafe
      </Text>

      <Text style={styles.count}>
        {menuItems.length} items on the menu
      </Text>

      {menuItems.length === 0 ? (

        <Text style={styles.empty}>
          No items found
        </Text>

      ) : (

        <FlatList
          data={menuItems}
          keyExtractor={(item) => item.id}

          renderItem={({ item }) => (
  <MenuCard
    name={item.name}
    price={item.price}
    details={item.details}
    onPress={() => handleAddItem(item.price)}
  />
)}
        />

      )}

      <View style={styles.order}>

        <Text style={styles.orderText}>
          Items: {itemCount}
        </Text>

        <Text style={styles.orderText}>
          Total: Rs. {total}
        </Text>

        <Button
          title="Clear Order"
          onPress={handleClear}
          color="red"
        />

      </View>

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    paddingTop: 60,
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },

  count: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },

  empty: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 30,
  },

  order: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },

  orderText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

});
