import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { TRANSFORMERS } from '../data/transformers';
import { COLORS } from '../theme/colors';


const HomeScreen = ({ navigation }) => {
    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Details', { item: item })}    >
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={[styles.faction, { color: item.faction === 'Autobot' ? COLORS.autobot : COLORS.decepticon }]}>
                    {item.faction.toUpperCase()}
                </Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={TRANSFORMERS}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={{ padding: 16 }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    card: {
        backgroundColor: COLORS.cardBg,
        borderRadius: 12,
        marginBottom: 16,
        overflow: 'hidden',
        flexDirection: 'row',
        elevation: 5
    },
    image: { width: 100, height: 100 },
    info: { padding: 12, justifyContent: 'center' },
    name: { fontSize: 18, fontWeight: 'bold', color: COLORS.textPrimary },
    faction: { fontSize: 12, fontWeight: '900', marginTop: 4 }
});

export default HomeScreen;