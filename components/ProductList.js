import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useMemo,
  useState,
  useEffect,
} from 'react';
import {FlatList, Text, StyleSheet, View} from 'react-native';
import {products, categories} from '../data/products';
import ProductItem from './ProductItem';
import SkeletonItem from './SkeletonItem';

const ProductList = forwardRef(({onViewChange}, ref) => {
  const flatListRef = useRef(null);

  const [loading, setLoading] = useState(true);

  // 🔥 Simulate API loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // 🔥 Build sectioned data
  const data = useMemo(() => {
    return categories.flatMap(category => [
      {
        type: 'header',
        title: category,
        key: `header-${category}`,
      },
      ...products
        .filter(p => p.category === category)
        .map(item => ({
          ...item,
          type: 'item',
          key: `item-${item.id}`,
        })),
    ]);
  }, []);

  // 🔥 Scroll to category
  useImperativeHandle(ref, () => ({
    scrollToCategory(category) {
      const index = data.findIndex(
        item => item.type === 'header' && item.title === category
      );

      if (index !== -1 && flatListRef.current) {
        flatListRef.current.scrollToIndex({
          index,
          animated: true,
          viewPosition: 0,
        });
      }
    },
  }));

  // 🔥 Sticky headers
  const stickyHeaderIndices = useMemo(() => {
    return data
      .map((item, index) => (item.type === 'header' ? index : null))
      .filter(index => index !== null);
  }, [data]);

  // 🔥 Smooth category sync
  const viewabilityConfig = {
    itemVisiblePercentThreshold: 60,
  };

  const onViewableItemsChanged = useRef(({viewableItems}) => {
    const visibleHeader = viewableItems.find(
      v => v.item.type === 'header'
    );

    if (visibleHeader) {
      onViewChange(visibleHeader.item.title);
    }
  }).current;

  // 🔥 Handle scroll failure
  const onScrollToIndexFailed = info => {
    setTimeout(() => {
      flatListRef.current?.scrollToIndex({
        index: info.index,
        animated: true,
      });
    }, 300);
  };

  // 🔥 Skeleton screen
  if (loading) {
    return (
      <View style={styles.skeletonContainer}>
        {[...Array(6)].map((_, index) => (
          <SkeletonItem key={index} />
        ))}
      </View>
    );
  }

  return (
    <FlatList
      ref={flatListRef}
      data={data}
      keyExtractor={item => item.key}
      stickyHeaderIndices={stickyHeaderIndices}
      onViewableItemsChanged={onViewableItemsChanged}
      viewabilityConfig={viewabilityConfig}
      onScrollToIndexFailed={onScrollToIndexFailed}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}
      renderItem={({item}) => {
        if (item.type === 'header') {
          return (
            <View style={styles.header}>
              <Text style={styles.headerText}>{item.title}</Text>
            </View>
          );
        }

        return <ProductItem item={item} />;
      }}
    />
  );
});

export default ProductList;

const styles = StyleSheet.create({
  container: {
    paddingTop: 10,
    paddingBottom: 120,
  },

  skeletonContainer: {
    padding: 16,
  },

  // 🔥 SECTION HEADER (Figma-like)
  header: {
    backgroundColor: '#F9FAFB',
    paddingVertical: 20,
    marginTop: 12,
  },

  headerText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
});