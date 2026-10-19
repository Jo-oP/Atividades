import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { styles } from './styles';

export default function LanchoneteHome() {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar style="light" />

      {/* Cabeçalho azul-escuro com título branco */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Home</Text>
        <TouchableOpacity
          style={styles.headerHubBtn}
          onPress={() => router.push('/')}
        >
          <Text style={styles.headerHubText}>Hub</Text>
        </TouchableOpacity>
      </View>

      {/* Conteúdo da Tela 1 */}
      <View style={styles.contentCenter}>
        <Text style={styles.mainTitle}>Lanchonete do IFRO</Text>
        <Text style={styles.subtitle}>Bem-vindo! Faça seu pedido.</Text>

        <TouchableOpacity
          style={styles.buttonPrimary}
          activeOpacity={0.8}
          onPress={() => router.push('/Atividade Lanchonete/cardapio')}
        >
          <Text style={styles.buttonPrimaryText}>Ver cardápio</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
