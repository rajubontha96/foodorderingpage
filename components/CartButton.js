import React, {useContext} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {CartContext} from '../context/CartContext';

export default function CartButton() {
  const {totalCount} = useContext(CartContext);

  if (totalCount === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Cart ({totalCount})</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#F97316',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontWeight: '600',
  },
});