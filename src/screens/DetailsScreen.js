import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, ActivityIndicator } from 'react-native';
import { getProductById } from '../services/api';
import { detailStyles as styles } from '../styles/AppStyles';

export default function DetailsScreen({ route }) {
  const { productId } = route.params;
  const [product, setProduct] = useState(null);

  useEffect(() => {
    async function fetchDetails() {
      const data = await getProductById(productId);
      setProduct(data);
    }
    fetchDetails();
  }, [productId]);

  if (!product) return <ActivityIndicator size="large" color="#2563EB" style={{marginTop: 50}} />;

  return (
    <ScrollView style={styles.container}>
      {/* Imagem do Produto */}
      <Image source={{ uri: product.images[0] || product.thumbnail }} style={styles.image} />
      
      {/* Título */}
      <Text style={styles.title}>{product.title}</Text>
      
      {/* Preço */}
      <Text style={styles.priceTag}>R$ {product.price}</Text>
      
      {/* Descrição */}
      <Text style={{fontWeight: 'bold', marginBottom: 5}}>Descrição:</Text>
      <Text style={styles.description}>{product.description}</Text>

    </ScrollView>
  );
}