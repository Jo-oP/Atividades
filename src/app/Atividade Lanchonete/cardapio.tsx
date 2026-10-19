import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { styles } from './styles';

const ITENS_CARDAPIO = [
  { id: '1', nome: 'X-Burger', preco: 'R$ 18,00' },
  { id: '2', nome: 'Pizza fatia', preco: 'R$ 9,00' },
  { id: '3', nome: 'Suco natural', preco: 'R$ 7,50' },
];

export default function LanchoneteCardapio() {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar style="light" />

      {/* Cabeçalho azul-escuro com seta e título brancos */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerBackBtn}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Text style={styles.headerBackArrow}>{'<'}</Text>
          <Text style={styles.headerTitle}>Cardápio</Text>
        </TouchableOpacity>
      </View>

      {/* Conteúdo da Tela 2 */}
      <View style={styles.contentList}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {ITENS_CARDAPIO.map((item) => (
            <View key={item.id} style={styles.menuCard}>
              <Text style={styles.menuItemTitle}>{item.nome}</Text>
              <Text style={styles.menuItemPrice}>{item.preco}</Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.bottomButtonContainer}>
          <TouchableOpacity
            style={styles.buttonPrimary}
            activeOpacity={0.8}
            onPress={() => router.push('/Atividade Lanchonete/pedido')}
          >
            <Text style={styles.buttonPrimaryText}>Fazer pedido</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
