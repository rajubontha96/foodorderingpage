import React, {useRef, useState} from 'react';
import {
  View,
  Platform,
  StyleSheet,
  StatusBar,
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import CategoryList from './components/CategoryList';
import ProductList from './components/ProductList';
import CartButton from './components/CartButton';
import {CartProvider} from './context/CartContext';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('Pizza');
  const listRef = useRef(null);

  const handleCategoryPress = category => {
    setSelectedCategory(category);
    listRef.current?.scrollToCategory(category);
  };

  return (
    <SafeAreaProvider>
      <CartProvider>
        <SafeAreaView style={styles.safeArea}>
          <StatusBar barStyle="dark-content" />

          <View style={styles.container}>
            {Platform.OS === 'web' ? (
              <View style={styles.webLayout}>
                
                {/* SIDEBAR */}
                <View style={styles.sidebar}>
                  <CategoryList
                    selected={selectedCategory}
                    onSelect={handleCategoryPress}
                    vertical
                  />
                </View>

                {/* MAIN CONTENT (FIXED WIDTH) */}
                <View style={styles.contentWrapper}>
                  <ProductList
                    ref={listRef}
                    onViewChange={setSelectedCategory}
                  />
                </View>
              </View>
            ) : (
              <>
                <CategoryList
                  selected={selectedCategory}
                  onSelect={handleCategoryPress}
                />

                <View style={styles.contentWrapper}>
                  <ProductList
                    ref={listRef}
                    onViewChange={setSelectedCategory}
                  />
                </View>
              </>
            )}

            {/* FLOATING CART */}
            <CartButton />
          </View>
        </SafeAreaView>
      </CartProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },

  container: {
    flex: 1,
  },

  webLayout: {
    flex: 1,
    flexDirection: 'row',
  },

  sidebar: {
    width: 240,
    backgroundColor: '#fff',
    borderRightWidth: 1,
    borderColor: '#E5E7EB',
    paddingTop: 20,
  },

  // 🔥 THIS FIXES YOUR UI COMPLETELY
  contentWrapper: {
    flex: 1,
    backgroundColor: '#F9FAFB',

    paddingHorizontal: 24,
    paddingTop: 10,

    maxWidth: 900,     // 🔥 IMPORTANT
    alignSelf: 'center',
    width: '100%',
  },
});