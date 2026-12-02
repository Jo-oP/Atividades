import React, { useState } from 'react';
import {
  Button,
  ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import axios from 'axios';
import { styles } from './styles';

// Tipo Proprietario conforme a resposta da API (e modelo apresentado no slide 12)
type Proprietario = {
  id: number;
  nome: string;
  cpf: string;
  telefone: string;
  email: string;
};

export default function AtividadeAxios() {
  const [proprietarios, setProprietarios] = useState<Proprietario[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  const url = 'https://apivacinacao.dev.vilhena.ifro.edu.br/proprietarios';

  // Função 1: Exatamente como pedido no slide 16 (mostra resposta.data no console)
  function listarProprietariosConsole() {
    setLoading(true);
    setStatusMessage('Buscando dados...');
    setIsError(false);

    axios
      .get(url)
      .then((resposta) => {
        console.log('--- RESPOSTA DA API (PROPRIETARIOS) ---');
        console.log(resposta.data);
        setStatusMessage(`Sucesso! ${resposta.data.length} proprietários exibidos no console.`);
      })
      .catch((err) => {
        console.log('Erro:', err.response?.data || err);
        setIsError(true);
        setStatusMessage('Erro ao buscar proprietários. Verifique o console.');
      })
      .finally(() => {
        setLoading(false);
      });
  }

  // Função 2: Busca com Axios e salva no estado para também renderizar na tela
  function carregarProprietariosTela() {
    setLoading(true);
    setStatusMessage('Carregando na tela...');
    setIsError(false);

    axios
      .get(url)
      .then((resposta) => {
        console.log('Carregando no estado do componente:', resposta.data);
        setProprietarios(resposta.data);
        setStatusMessage(`${resposta.data.length} proprietários carregados na tela!`);
      })
      .catch((err) => {
        console.log('Erro:', err.response?.data || err);
        setIsError(true);
        setStatusMessage('Erro ao carregar proprietários na tela.');
      })
      .finally(() => {
        setLoading(false);
      });
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Cabeçalho */}
        <View style={styles.header}>
          <Text style={styles.title}>Atividade Axios</Text>
          <TouchableOpacity style={styles.hubBtn} onPress={() => router.push('/')}>
            <Text style={styles.hubBtnText}>Voltar ao Hub</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.endpointText}>GET: {url}</Text>

        {/* Botões de Ação */}
        <View style={styles.buttonGroup}>
          <Button
            title="Carregar no Console (Slide 16)"
            onPress={listarProprietariosConsole}
            color="#2563EB"
          />
          <Button
            title="Carregar e Exibir na Tela"
            onPress={carregarProprietariosTela}
            color="#059669"
          />
        </View>

        {/* Feedback visual de status / loading */}
        {loading && (
          <View style={[styles.statusBox, styles.statusLoading]}>
            <ActivityIndicator size="small" color="#0284C7" />
            <Text style={[styles.statusText, { color: '#0369A1', marginTop: 4, textAlign: 'center' }]}>
              {statusMessage}
            </Text>
          </View>
        )}

        {!loading && statusMessage && (
          <View style={[styles.statusBox, isError ? styles.statusError : styles.statusSuccess]}>
            <Text style={[styles.statusText, { color: isError ? '#DC2626' : '#16A34A', textAlign: 'center' }]}>
              {statusMessage}
            </Text>
          </View>
        )}

        {/* Lista de Proprietários Renderizada */}
        <Text style={styles.subtitle}>
          Proprietários Recebidos ({proprietarios.length})
        </Text>

        {proprietarios.length === 0 ? (
          <Text style={styles.emptyText}>
            Nenhum dado na tela ainda. Toque em um dos botões acima para consumir a API via Axios.
          </Text>
        ) : (
          proprietarios.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={styles.badgeId}>
                <Text style={styles.badgeIdText}>ID: {item.id}</Text>
              </View>
              <Text style={styles.cardTitle}>{item.nome}</Text>
              <Text style={styles.cardDetail}>📄 CPF: {item.cpf}</Text>
              <Text style={styles.cardDetail}>📞 Telefone: {item.telefone}</Text>
              <Text style={styles.cardDetail}>✉️ E-mail: {item.email}</Text>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

