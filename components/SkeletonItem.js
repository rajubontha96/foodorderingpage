import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function SkeletonItem() {
  return <View style={styles.skeleton} />;
}

const styles = StyleSheet.create({
  skeleton: {
    height: 80,
    backgroundColor: '#E5E7EB',
    borderRadius: 10,
    marginBottom: 12,
  },
});
