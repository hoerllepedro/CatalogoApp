import React, { useEffect, useState, useLayoutEffect } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useDispatch } from 'react-redux';
import { logout } from '../store/store';
import { Ionicons } from '@expo/vector-icons';

import { getProductsByCategory } from '../services/api';
import { homeStyles as styles } from '../styles/AppStyles';

export default function HomeScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('masculino');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();

  const MALE_CATEGORY = 'mens-shirts'; 
  const FEMALE_CATEGORY = 'womens-dresses'; 

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity 
          onPress={() => dispatch(logout())} 
          style={{ marginRight: 15 }}
        >
          <Ionicons name="log-out-outline" size={24} color="#EF4444" />
        </TouchableOpacity>
      ),
      title: 'Catálogo',
    });
  }, [navigation]);

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setLoading(true);
    const category = activeTab === 'masculino' ? MALE_CATEGORY : FEMALE_CATEGORY;
    const data = await getProductsByCategory(category);
    setProducts(data);
    setLoading(false);
  };

  const renderProduct = ({ item }) => (
    <TouchableOpacity 
      style={styles.productCard}
      onPress={() => navigation.navigate('Details', { productId: item.id })}
    >
      <Image source={{ uri: item.thumbnail }} style={styles.productImage} resizeMode="contain" />
      <Text style={styles.productTitle} numberOfLines={1}>{item.title}</Text>
      <Text style={styles.productDesc} numberOfLines={2}>{item.description}</Text>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Text style={styles.productPrice}>R$ {item.price}</Text>
          <Text style={styles.discountPrice}>R$ {(item.price * 1.2).toFixed(2)}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'masculino' && styles.activeTab]}
          onPress={() => setActiveTab('masculino')}
        >
          <Text style={[styles.tabText, activeTab === 'masculino' && styles.activeTabText]}>
            Produtos Masculinos
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'feminino' && styles.activeTab]}
          onPress={() => setActiveTab('feminino')}
        >
          <Text style={[styles.tabText, activeTab === 'feminino' && styles.activeTabText]}>
            Produtos Femininos
          </Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#2563EB" style={{marginTop: 50}} />
      ) : (
        <FlatList
          data={products}
          renderItem={renderProduct}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
}