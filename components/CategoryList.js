import React from 'react';
import {ScrollView, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {categories} from '../data/products';

export default function CategoryList({selected, onSelect, vertical}) {
  return (
    <ScrollView
      horizontal={!vertical}
      style={[styles.container, vertical && styles.vertical]}
    >
      {categories.map(cat => (
        <TouchableOpacity key={cat} onPress={() => onSelect(cat)}>
          <Text style={[
            styles.item,
            selected === cat && styles.active
          ]}>
            {cat}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#E5E7EB',
  },
  vertical: {
    width: 200,
    borderRightWidth: 1,
    borderColor: '#E5E7EB',
  },
 item: {
  padding: 12,
  marginVertical: 4,
  borderRadius: 8,
  color: '#374151',
},

active: {
  backgroundColor: '#F97316',
  color: '#fff',
  fontWeight: '600',
},
});