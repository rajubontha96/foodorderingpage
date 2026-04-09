import React, {useContext} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import {CartContext} from '../context/CartContext';

export default function ProductItem({item}) {
  const {cart, addItem, removeItem} = useContext(CartContext);
  const qty = cart[item.id]?.qty || 0;

  return (
    <View style={styles.card}>
      {/* LEFT CONTENT */}
      <View style={styles.left}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.price}>₹{item.price}</Text>
      </View>

      {/* RIGHT CONTENT */}
      <View style={styles.right}>
        {/* ✅ LOCAL IMAGE (IMPORTANT FIX) */}
        <Image source={item.image} style={styles.image} />

        {/* BUTTON / STEPPER */}
        {qty === 0 ? (
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => addItem(item)}
            activeOpacity={0.7}
          >
            <Text style={styles.addText}>ADD</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.stepper}>
            <TouchableOpacity
              onPress={() => removeItem(item)}
              activeOpacity={0.7}
            >
              <Text style={styles.step}>−</Text>
            </TouchableOpacity>

            <Text style={styles.qty}>{qty}</Text>

            <TouchableOpacity
              onPress={() => addItem(item)}
              activeOpacity={0.7}
            >
              <Text style={styles.step}>+</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,

    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    // 🔥 Clean modern shadow
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },

  left: {
    flex: 1,
    paddingRight: 16,
  },

  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },

  price: {
    marginTop: 6,
    fontSize: 14,
    color: '#6B7280',
  },

  right: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  image: {
    width: 100,
    height: 100,
    borderRadius: 12,
    marginBottom: 8,
  },

  addBtn: {
    borderWidth: 1.5,
    borderColor: '#F97316',
    borderRadius: 6,
    paddingHorizontal: 18,
    paddingVertical: 6,
  },

  addText: {
    color: '#F97316',
    fontWeight: '700',
    fontSize: 12,
  },

  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F97316',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },

  step: {
    color: '#fff',
    fontSize: 16,
    paddingHorizontal: 8,
    fontWeight: '700',
  },

  qty: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});