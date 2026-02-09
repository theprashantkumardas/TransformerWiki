import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { COLORS } from '../theme/colors';
import StatBar from '../components/StatBar';

const DetailsScreen = ({ route, navigation }) => {
  // 1. Safe Check: If route.params doesn't exist, show a fallback
  if (!route.params || !route.params.item) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ color: 'white' }}>No Data Found</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={{ color: COLORS.primary, marginTop: 10 }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const { item } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description}>{item.description}</Text>
        
        <Text style={styles.sectionTitle}>Technical Specs</Text>
        
        {/* Updated labels to match your TRANSFORMERS data exactly */}
        <StatBar label="Strength" value={item.stats.strength} />
        <StatBar label="Intelligence" value={item.stats.intelligence} />
        <StatBar label="Speed" value={item.stats.speed} />
        <StatBar label="Firepower" value={item.stats.firepower} /> 
      </View>
    </ScrollView>
  );
};

// ... keep your styles as they were
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    image: { 
        width: '100%', 
        height: 350,
        borderRadius: 20,
        overflow: 'hidden',
        padding: 20,
        margin: 20,
    },
    content: { padding: 20 },
    name: { color: COLORS.text, fontSize: 32, fontWeight: 'bold', marginBottom: 10 },
    description: { color: COLORS.textDim, fontSize: 16, lineHeight: 24, marginBottom: 20 },
    sectionTitle: { color: COLORS.primary, fontSize: 20, fontWeight: 'bold', marginVertical: 15 }
  });

export default DetailsScreen;