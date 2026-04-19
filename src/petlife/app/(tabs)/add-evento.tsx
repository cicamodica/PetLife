import React, { useState, useEffect, useContext } from 'react';
import {View, StyleSheet, ScrollView, Text, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { HomeHeader } from '@/components/home-header';
import { UserContext } from '@/contexts/userContext';
import { ArrowLeftButton } from '@/components/icons';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';
import { FontFamily } from '@/constants/theme';

const BASE_URL = 'http://10.0.2.2:3000';

const TIPOS = ['Lembrete', 'Banho', 'Tosa', 'Consulta', 'Vacina', 'Medicamento'];
const RECORRENCIAS = ['Sem recorrência', 'Diário', 'Semanal', 'Quinzenal', 'Mensal'];

type Pet = { id: string; nome: string; especie: string };

const AddCalendarioScreen = () => {
  const router = useRouter();
  const { user } = useContext(UserContext);

  const [titulo, setTitulo] = useState('');
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [tipo, setTipo] = useState('Lembrete');
  const [recorrencia, setRecorrencia] = useState('Sem recorrência');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [pets, setPets] = useState<Pet[]>([]);
  const [petSelecionado, setPetSelecionado] = useState<Pet | null>(null);

  const [showPetDropdown, setShowPetDropdown] = useState(false);
  const [showTipoDropdown, setShowTipoDropdown] = useState(false);
  const [showRecorrenciaDropdown, setShowRecorrenciaDropdown] = useState(false);

  useEffect(() => {
    const buscarPets = async () => {
      if (!user?.id) return;
      try {
        const res = await fetch(`${BASE_URL}/pets?tutor_id=${user.id}`);
        const dados = await res.json();
        setPets(dados);
      } catch {
        console.log('Erro ao buscar pets');
      }
    };
    buscarPets();
  }, [user?.id]);

  const canSubmit = titulo.trim().length > 0 && data.trim().length > 0;

  const handleSave = async () => {
    setError(null);

    if (!titulo.trim()) {
      setError('Informe um título para o evento.');
      return;
    }
    if (!data.trim()) {
      setError('Informe a data do evento.');
      return;
    }

    const [dia, mes, ano] = data.split('/');
    const dataFormatada = `${ano}-${mes}-${dia}`;

    const novoEvento = {
      pet_id: petSelecionado ? petSelecionado.id : null,
      servico: titulo.trim(),
      data_hora: hora
        ? `${dataFormatada}T${hora}:00.000Z`
        : `${dataFormatada}T00:00:00.000Z`,
      recorrente: recorrencia !== 'Sem recorrência',
      intervalo_dias:
        recorrencia === 'Diário' ? 1
        : recorrencia === 'Semanal' ? 7
        : recorrencia === 'Quinzenal' ? 15
        : recorrencia === 'Mensal' ? 30
        : null,
    };

    console.log('Enviando:', JSON.stringify(novoEvento));

    try {
      setLoading(true);
      const response = await fetch(`${BASE_URL}/eventos_rotina`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novoEvento),
      });

      console.log('Status:', response.status);

      if (!response.ok) throw new Error('Erro ao salvar evento');

      router.back();
    } catch (e) {
      setError('Não foi possível salvar o evento. Verifique o json-server e tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.safeArea, styles.centered]}>
        <ActivityIndicator size="large" color="#4F46E5" />
        <Text style={styles.loadingText}>Salvando evento…</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={{ paddingHorizontal: 20, paddingTop: 4 }}>
        <HomeHeader />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.container}>

          <View style={styles.headerRow}>
         <ArrowLeftButton onPress={() => router.replace('/(tabs)/calendar')} color='black' />
            <Text style={styles.title}>Novo Evento</Text>
          </View>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          {/* Título */}
          <Text style={styles.label}>Título</Text>
          <TextInput
            placeholder="Ex: Banho e Tosa"
            style={styles.input}
            value={titulo}
            onChangeText={setTitulo}
          />

          {/* Pet */}
          <Text style={styles.label}>Pet (opcional)</Text>
          <TouchableOpacity
            style={styles.input}
            onPress={() => {
              setShowPetDropdown(!showPetDropdown);
              setShowTipoDropdown(false);
              setShowRecorrenciaDropdown(false);
            }}
          >
            <View style={styles.row2}>
              <Text style={petSelecionado ? styles.inputText : styles.placeholder}>
                {petSelecionado ? `${petSelecionado.nome} • ${petSelecionado.especie}` : 'Selecione um pet'}
              </Text>
              <Text style={styles.arrow}>⌄</Text>
            </View>
          </TouchableOpacity>
          {showPetDropdown && (
            <ScrollView style={styles.dropdown} nestedScrollEnabled>
              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => { setPetSelecionado(null); setShowPetDropdown(false); }}
              >
                <Text style={styles.placeholder}>Nenhum pet</Text>
              </TouchableOpacity>
              {pets.length === 0 && (
                <Text style={[styles.placeholder, { padding: 16 }]}>Nenhum pet encontrado</Text>
              )}
              {pets.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.dropdownItem, petSelecionado?.id === item.id && styles.dropdownItemSelected]}
                  onPress={() => { setPetSelecionado(item); setShowPetDropdown(false); }}
                >
                  <Text style={styles.inputText}>{item.nome} • {item.especie}</Text>
                  {petSelecionado?.id === item.id && <Text style={styles.check}>✓</Text>}
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          {/* Data e Hora */}
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Data</Text>
              <TextInput
                placeholder="dd/mm/aaaa"
                style={styles.input}
                value={data}
                onChangeText={(text) => {
                  const numeros = text.replace(/\D/g, '');
                  let formatado = numeros;
                  if (numeros.length >= 3 && numeros.length <= 4) {
                    formatado = `${numeros.slice(0, 2)}/${numeros.slice(2)}`;
                  } else if (numeros.length >= 5) {
                    formatado = `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}/${numeros.slice(4, 8)}`;
                  }
                  setData(formatado);
                }}
                keyboardType="numeric"
                maxLength={10}
              />
            </View>
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.label}>Horário</Text>
              <TextInput
                placeholder="hh:mm"
                style={styles.input}
                value={hora}
                onChangeText={(text) => {
                  const numeros = text.replace(/\D/g, '');
                  let formatado = numeros;
                  if (numeros.length >= 3) {
                    formatado = `${numeros.slice(0, 2)}:${numeros.slice(2, 4)}`;
                  }
                  setHora(formatado);
                }}
                keyboardType="numeric"
                maxLength={5}
              />
            </View>
          </View>

          {/* Tipo */}
          <Text style={styles.label}>Tipo</Text>
          <TouchableOpacity
            style={styles.input}
            onPress={() => {
              setShowTipoDropdown(!showTipoDropdown);
              setShowPetDropdown(false);
              setShowRecorrenciaDropdown(false);
            }}
          >
            <View style={styles.row2}>
              <Text style={styles.inputText}>{tipo}</Text>
              <Text style={styles.arrow}>⌄</Text>
            </View>
          </TouchableOpacity>
          {showTipoDropdown && (
            <ScrollView style={styles.dropdown} nestedScrollEnabled>
              {TIPOS.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[styles.dropdownItem, tipo === item && styles.dropdownItemSelected]}
                  onPress={() => { setTipo(item); setShowTipoDropdown(false); }}
                >
                  <Text style={styles.inputText}>{item}</Text>
                  {tipo === item && <Text style={styles.check}>✓</Text>}
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          {/* Recorrência */}
          <Text style={styles.label}>Recorrência (opcional)</Text>
          <TouchableOpacity
            style={styles.input}
            onPress={() => {
              setShowRecorrenciaDropdown(!showRecorrenciaDropdown);
              setShowPetDropdown(false);
              setShowTipoDropdown(false);
            }}
          >
            <View style={styles.row2}>
              <Text style={styles.inputText}>{recorrencia}</Text>
              <Text style={styles.arrow}>⌄</Text>
            </View>
          </TouchableOpacity>
          {showRecorrenciaDropdown && (
            <ScrollView style={styles.dropdown} nestedScrollEnabled>
              {RECORRENCIAS.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[styles.dropdownItem, recorrencia === item && styles.dropdownItemSelected]}
                  onPress={() => { setRecorrencia(item); setShowRecorrenciaDropdown(false); }}
                >
                  <Text style={styles.inputText}>{item}</Text>
                  {recorrencia === item && <Text style={styles.check}>✓</Text>}
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          {/* Botões */}
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.cancel} onPress={() => router.back()}>
              <Text style={styles.cancelText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.save, !canSubmit && { opacity: 0.5 }]}
              onPress={handleSave}
              disabled={!canSubmit}
            >
              <Text style={styles.saveText}>Salvar</Text>
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddCalendarioScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#white' },
  centered: { justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 12, fontSize: 15, color: '#333' },
  errorText: { color: '#b91c1c', marginHorizontal: 20, marginBottom: 8, fontSize: 14 },
  scrollContent: { flexGrow: 1 },
  container: { flex: 1, padding: 20 },
headerRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 20,
  marginTop: 10,
},
  title: { fontSize: 26, fontWeight: 'bold' },
  label: { marginTop: 10, marginBottom: 5 },
  input: {
    backgroundColor: '#FFF', borderRadius: 12,
    padding: 14, borderWidth: 1, borderColor: '#E5E7EB',
    justifyContent: 'center',
  },
  inputText: { color: '#111827' },
  placeholder: { color: '#9CA3AF' },
  row: { flexDirection: 'row', marginTop: 10 },
  row2: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  arrow: { color: '#9CA3AF', fontSize: 16 },
  dropdown: {
    backgroundColor: '#FFF', borderRadius: 12,
    borderWidth: 1, borderColor: '#E5E7EB',
    marginTop: 4, maxHeight: 180,
  },
  dropdownItem: {
    padding: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6',
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  dropdownItemSelected: { backgroundColor: '#F5F3FF' },
  check: { color: '#4F46E5', fontWeight: 'bold' },
  buttonRow: { flexDirection: 'row', marginTop: 30 },
  cancel: {
    flex: 1, padding: 15, marginRight: 10, borderRadius: 12,
    alignItems: 'center', backgroundColor: '#FFF',
    borderWidth: 1, borderColor: '#E5E7EB',
  },
  cancelText: { color: '#000' },
  save: {
    flex: 1, backgroundColor: '#4F46E5',
    padding: 15, borderRadius: 12, alignItems: 'center',
  },
  saveText: { color: '#FFF', fontWeight: 'bold' },
});