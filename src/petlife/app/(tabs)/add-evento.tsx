import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TextInput,
  Pressable,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';
import { HomeHeader } from '@/components/home-header';
import { UserContext } from '@/contexts/userContext';
import { ArrowLeft, Calendar, Clock, Trash2 } from '@/lib/lucide';
import { Colors, Radius, Spacing, Typography, FontFamily } from '@/constants/theme';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getJsonServerBaseUrl } from '@/lib/jsonServerBaseUrl';

const BASE_URL = getJsonServerBaseUrl();

const TIPOS = ['Lembrete', 'Cuidado', 'Banho', 'Tosa', 'Medicamento'];
const RECORRENCIAS = ['Sem recorrência', 'Diário', 'Semanal', 'Quinzenal', 'Mensal'];

type Pet = { id: string; nome: string; especie: string };

type Evento = {
  id?: string;
  pet_id: string | null;
  servico: string;
  tipo: string;
  data_hora: string;
  recorrente: boolean;
  intervalo_dias: number | null;
};

function formatDateBrInput(date: Date) {
  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const year = date.getUTCFullYear();
  return `${day}/${month}/${year}`;
}

function formatDateMask(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4, 8)}`;
}

function formatTimeMask(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}:${digits.slice(2, 4)}`;
}

function getDatePickerValue(dateValue: string) {
  const parts = String(dateValue).split('/');
  if (parts.length === 3) {
    const [day, month, year] = parts;
    const parsed = new Date(`${year}-${month}-${day}T00:00:00Z`);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  return new Date();
}

function extractDateFromIso(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const year = date.getUTCFullYear();
  return `${day}/${month}/${year}`;
}

function extractTimeFromIso(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const h = String(date.getUTCHours()).padStart(2, '0');
  const m = String(date.getUTCMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

function extractRecorrencia(recorrente: boolean, intervalo: number | null) {
  if (!recorrente || !intervalo) return 'Sem recorrência';
  if (intervalo === 1) return 'Diário';
  if (intervalo === 7) return 'Semanal';
  if (intervalo === 15) return 'Quinzenal';
  if (intervalo === 30) return 'Mensal';
  return 'Sem recorrência';
}

const AddCalendarioScreen = () => {
  const router = useRouter();
  const { user } = useContext(UserContext);
  const { eventoId } = useLocalSearchParams<{ eventoId?: string }>();

  const isEditMode = !!eventoId;

  const [titulo, setTitulo] = useState('');
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [tipo, setTipo] = useState('Lembrete');
  const [recorrencia, setRecorrencia] = useState('Sem recorrência');
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [pets, setPets] = useState<Pet[]>([]);
  const [petSelecionado, setPetSelecionado] = useState<Pet | null>(null);

  const [showPetDropdown, setShowPetDropdown] = useState(false);
  const [showTipoDropdown, setShowTipoDropdown] = useState(false);
  const [showRecorrenciaDropdown, setShowRecorrenciaDropdown] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false); // NOVO
  const [dateTouched, setDateTouched] = useState(false);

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

  useEffect(() => {
    if (!isEditMode) return;

    const carregarEvento = async () => {
      try {
        const res = await fetch(`${BASE_URL}/eventos_rotina/${eventoId}`);
        const evento: Evento = await res.json();

        setTitulo(evento.servico ?? '');
        setTipo(evento.tipo ?? 'Lembrete');
        setData(extractDateFromIso(evento.data_hora));
        setHora(extractTimeFromIso(evento.data_hora));
        setRecorrencia(extractRecorrencia(evento.recorrente, evento.intervalo_dias));
        setDateTouched(true);

        if (evento.pet_id) {
          const resPet = await fetch(`${BASE_URL}/pets/${evento.pet_id}`);
          const petData = await resPet.json();
          setPetSelecionado(petData ?? null);
        }
      } catch {
        Alert.alert('Erro', 'Não foi possível carregar o evento para edição.');
      }
    };

    carregarEvento();
  }, [isEditMode, eventoId]);

  const canSubmit = titulo.trim().length > 0 && data.trim().length >= 10;

  const closeAllDropdowns = () => {
    setShowPetDropdown(false);
    setShowTipoDropdown(false);
    setShowRecorrenciaDropdown(false);
  };

  const buildEvento = () => {
    const parts = data.split('/');
    const [dia, mes, ano] = parts;
    const dataFormatada = `${ano}-${mes}-${dia}`;

    return {
      pet_id: petSelecionado ? petSelecionado.id : null,
      tutor_id: user?.id,
      servico: titulo.trim(),
      tipo,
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
  };

  const handleSave = async () => {
    if (!titulo.trim()) {
      Alert.alert('Campo obrigatório', 'Informe um título para o evento.');
      return;
    }
    if (!data.trim()) {
      Alert.alert('Campo obrigatório', 'Informe a data do evento.');
      return;
    }

    const parts = data.split('/');
    if (parts.length !== 3 || parts[2].length !== 4) {
      Alert.alert('Data inválida', 'Preencha a data no formato DD/MM/AAAA.');
      return;
    }

    try {
      setSaving(true);

          const evento = buildEvento();

            console.log('EVENTO ENVIADO:', evento);
      if (isEditMode) {
        const response = await fetch(`${BASE_URL}/eventos_rotina/${eventoId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(buildEvento()),
        });

        if (!response.ok) throw new Error('Erro ao atualizar evento');

        Alert.alert('Sucesso', 'Evento atualizado com sucesso!', [
          { text: 'OK', onPress: () => router.push('/(tabs)/calendar') },
        ]);
      } else {
        const response = await fetch(`${BASE_URL}/eventos_rotina`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(buildEvento()),
        });

Alert.alert('Sucesso', 'Evento salvo com sucesso!', [
  {
    text: 'OK',
    onPress: () => {
      // Resetar os campos
      setTitulo('');
      setData('');
      setHora('');
      setTipo('');
      setRecorrencia('');
      setPetSelecionado(null);
      router.push('/(tabs)/calendar');
    }
  },
]);
      }
    } catch (error) {
        console.log('ERRO REAL:', error);
        Alert.alert('Erro', 'Não foi possível salvar o evento.');
      }
  finally {
      setSaving(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Excluir evento',
      'Tem certeza que deseja excluir este evento? Esta ação não pode ser desfeita.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              setDeleting(true);
              const response = await fetch(`${BASE_URL}/eventos_rotina/${eventoId}`, {
                method: 'DELETE',
              });

              if (!response.ok) throw new Error('Erro ao excluir');

              Alert.alert('Sucesso', 'Evento excluído com sucesso!', [
                { text: 'OK', onPress: () => router.push('/(tabs)/calendar') },
              ]);
            } catch {
              Alert.alert('Erro', 'Não foi possível excluir o evento.');
            } finally {
              setDeleting(false);
            }
          },
        },
      ],
    );
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

    <SafeAreaView style={styles.safeArea} edges={['top']}>
          <View style={{ paddingHorizontal: 20, paddingTop: 4 }}>
            <HomeHeader />
          </View>
        <View style={styles.container}>
          <View style={styles.header}>
            <View style={styles.headerTop}>
              <Pressable style={styles.backButton} onPress={() => router.push('/(tabs)/calendar')}>
                <ArrowLeft size={20} color="black" />
              </Pressable>

              {isEditMode && (
                <Pressable
                  style={styles.deleteButton}
                  onPress={handleDelete}
                  disabled={deleting}
                >
                  <Trash2 size={20} color={Colors.danger} />
                </Pressable>
              )}
            </View>

            <View>
              <View style={styles.titleRow}>
                <Text style={styles.headerTitle}>
                  {isEditMode ? 'Editar Evento' : 'Novo Evento'}
                </Text>
              </View>
              <Text style={styles.headerSubtitle}>Calendário de rotina</Text>
            </View>
          </View>

          <ScrollView
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            {/* Título */}
            <Card>
              <CardContent style={styles.sectionContent}>
                <Text style={styles.label}>Título</Text>
                <TextInput
                  placeholder="Ex: Banho e Tosa"
                  placeholderTextColor={Colors.textLight}
                  style={styles.input}
                  value={titulo}
                  onChangeText={setTitulo}
                  autoCapitalize="sentences"
                />
              </CardContent>
            </Card>

            {/* Pet */}
            <Card>
              <CardContent style={styles.sectionContent}>
                <Text style={styles.label}>Pet (opcional)</Text>
                <View style={styles.selectWrapper}>
                  <Pressable
                    style={styles.selectField}
                    onPress={() => { closeAllDropdowns(); setShowPetDropdown((p) => !p); }}
                  >
                    <Text style={[styles.selectFieldText, !petSelecionado && styles.selectPlaceholderText]}>
                      {petSelecionado ? `${petSelecionado.nome} • ${petSelecionado.especie}` : 'Selecione um pet'}
                    </Text>
                    <Text style={styles.selectArrow}>{showPetDropdown ? '▲' : '▼'}</Text>
                  </Pressable>

                  {showPetDropdown && (
                    <View style={styles.dropdown}>
                      <Pressable
                        style={styles.dropdownItem}
                        onPress={() => { setPetSelecionado(null); setShowPetDropdown(false); }}
                      >
                        <Text style={styles.selectPlaceholderText}>Nenhum pet</Text>
                      </Pressable>

                      {pets.length === 0 && (
                        <Text style={[styles.selectPlaceholderText, { padding: Spacing.md }]}>
                          Nenhum pet encontrado
                        </Text>
                      )}

                      {pets.map((item) => {
                        const selected = petSelecionado?.id === item.id;
                        return (
                          <Pressable
                            key={item.id}
                            style={[styles.dropdownItem, selected && styles.dropdownItemSelected]}
                            onPress={() => { setPetSelecionado(item); setShowPetDropdown(false); }}
                          >
                            <Text style={[styles.dropdownItemText, selected && styles.dropdownItemTextSelected]}>
                              {item.nome} • {item.especie}
                            </Text>
                          </Pressable>
                        );
                      })}
                    </View>
                  )}
                </View>
              </CardContent>
            </Card>

            {/* Data e Hora */}
            <View style={styles.row}>
              <Card style={styles.halfCard}>
                <CardContent style={styles.sectionContent}>
                  <Text style={styles.label}>Data</Text>
                  <View style={styles.inputWithIcon}>
                    <TextInput
                      placeholder="DD/MM/AAAA"
                      placeholderTextColor={Colors.textLight}
                      style={styles.inputWithIconField}
                      value={data}
                      onChangeText={(text) => { setDateTouched(true); setData(formatDateMask(text)); }}
                      onFocus={() => setDateTouched(true)}
                      keyboardType="numeric"
                      maxLength={10}
                    />
                    <Pressable onPress={() => setShowDatePicker(true)} style={styles.inputIconButton}>
                      <Calendar size={18} color={Colors.textMuted} />
                    </Pressable>
                  </View>
                </CardContent>
              </Card>

              <Card style={styles.halfCard}>
                <CardContent style={styles.sectionContent}>
                  <Text style={styles.label}>Horário</Text>
                  {/* ALTERADO: adicionado botão com ícone de relógio */}
                  <View style={styles.inputWithIcon}>
                    <TextInput
                      placeholder="HH:mm"
                      placeholderTextColor={Colors.textLight}
                      style={styles.inputWithIconField}
                      value={hora}
                      onChangeText={(text) => setHora(formatTimeMask(text))}
                      keyboardType="numeric"
                      maxLength={5}
                    />
                    <Pressable onPress={() => setShowTimePicker(true)} style={styles.inputIconButton}>
                      <Clock size={18} color={Colors.textMuted} />
                    </Pressable>
                  </View>
                </CardContent>
              </Card>
            </View>

            {/* Tipo */}
            <Card>
              <CardContent style={styles.sectionContent}>
                <Text style={styles.label}>Tipo</Text>
                <View style={styles.selectWrapper}>
                  <Pressable
                    style={styles.selectField}
                    onPress={() => { closeAllDropdowns(); setShowTipoDropdown((p) => !p); }}
                  >
                    <Text style={styles.selectFieldText}>{tipo}</Text>
                    <Text style={styles.selectArrow}>{showTipoDropdown ? '▲' : '▼'}</Text>
                  </Pressable>

                  {showTipoDropdown && (
                    <View style={styles.dropdown}>
                      {TIPOS.map((item) => {
                        const selected = tipo === item;
                        return (
                          <Pressable
                            key={item}
                            style={[styles.dropdownItem, selected && styles.dropdownItemSelected]}
                            onPress={() => { setTipo(item); setShowTipoDropdown(false); }}
                          >
                            <Text style={[styles.dropdownItemText, selected && styles.dropdownItemTextSelected]}>
                              {item}
                            </Text>
                          </Pressable>
                        );
                      })}
                    </View>
                  )}
                </View>
              </CardContent>
            </Card>

            {/* Recorrência */}
            <Card>
              <CardContent style={styles.sectionContent}>
                <Text style={styles.label}>Recorrência (opcional)</Text>
                <View style={styles.selectWrapper}>
                  <Pressable
                    style={styles.selectField}
                    onPress={() => { closeAllDropdowns(); setShowRecorrenciaDropdown((p) => !p); }}
                  >
                    <Text style={styles.selectFieldText}>{recorrencia}</Text>
                    <Text style={styles.selectArrow}>{showRecorrenciaDropdown ? '▲' : '▼'}</Text>
                  </Pressable>

                  {showRecorrenciaDropdown && (
                    <View style={styles.dropdown}>
                      {RECORRENCIAS.map((item) => {
                        const selected = recorrencia === item;
                        return (
                          <Pressable
                            key={item}
                            style={[styles.dropdownItem, selected && styles.dropdownItemSelected]}
                            onPress={() => { setRecorrencia(item); setShowRecorrenciaDropdown(false); }}
                          >
                           <Text style={[styles.dropdownItemText, selected && styles.dropdownItemTextSelected]}>
                             {item}
                           </Text>
                           </Pressable>
                        );
                      })}
                    </View>
                  )}
                </View>
              </CardContent>
            </Card>

            {/* Botões */}
            <View style={styles.actions}>
              <View style={styles.actionItem}>
                <Button
                  title="Cancelar"
                  onPress={() => router.push('/(tabs)/calendar')}
                  variant="outline"
                  size="sm"
                />
              </View>

              <View style={styles.actionItem}>
                <Button
                  title={saving ? 'Salvando...' : isEditMode ? 'Atualizar' : 'Salvar Evento'}
                  onPress={handleSave}
                  variant="default"
                  size="sm"
                  fullWidth={false}
                  disabled={!canSubmit || saving}
                  style={{ backgroundColor: Colors.blueMedium}}
                  textStyle={{ color: Colors.white }}
                />
              </View>
            </View>
          </ScrollView>
        </View>

        {showDatePicker && Platform.OS !== 'web' && (
          <DateTimePicker
            value={getDatePickerValue(data)}
            mode="date"
            display="calendar"
            onChange={(event, selectedDate) => {
              if (Platform.OS === 'android') setShowDatePicker(false);
              if (selectedDate) {
                setData(formatDateBrInput(selectedDate));
                setDateTouched(true);
              }
            }}
          />
        )}

        {/* NOVO: TimePicker */}
        {showTimePicker && Platform.OS !== 'web' && (
          <DateTimePicker
            value={(() => {
              const [h, m] = hora.split(':');
              const d = new Date();
              d.setHours(Number(h) || 0, Number(m) || 0, 0);
              return d;
            })()}
            mode="time"
            display="default"
            onChange={(event, selectedDate) => {
              if (Platform.OS === 'android') setShowTimePicker(false);
              if (selectedDate) {
                const h = String(selectedDate.getHours()).padStart(2, '0');
                const m = String(selectedDate.getMinutes()).padStart(2, '0');
                setHora(`${h}:${m}`);
              }
            }}
          />
        )}
      </SafeAreaView>
    </>
  );
};

export default AddCalendarioScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  homeHeaderWrapper: {
    marginHorizontal: Spacing.lg,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      paddingHorizontal: Spacing.lg,
      paddingTop: Spacing.lg,
      paddingBottom: Spacing.lg,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
  },
  backButton: {
    height: 40,
    width: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
    backgroundColor: Colors.white,
  },
  deleteButton: {
    width: 40,
    height: 40,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.danger,
  },
  headerTitle: {
    fontFamily: FontFamily.primary,
    fontSize: Typography.xl + 2,
    lineHeight: Typography.xl + 10,
    color: Colors.black,
    flexShrink: 1,
  },
  headerSubtitle: {
    fontFamily: FontFamily.secondary,
    fontSize: Typography.sm,
    lineHeight: Typography.sm + 6,
    color: Colors.textMuted,
    opacity: 0.88,
  },
  content: {
    padding: Spacing.lg,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.md,
  },
  sectionContent: {
    paddingTop: Spacing.lg,
  },
  label: {
    fontFamily: FontFamily.primary,
    fontSize: Typography.sm,
    color: Colors.light.text,
    marginBottom: Spacing.md - 2,
  },
  input: {
    fontFamily: FontFamily.secondary,
    minHeight: 48,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.md,
    fontSize: Typography.sm,
    color: Colors.light.text,
  },
  inputWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    backgroundColor: Colors.white,
    minHeight: 48,
  },
  inputWithIconField: {
    flex: 1,
    fontFamily: FontFamily.secondary,
    fontSize: Typography.sm,
    color: Colors.light.text,
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.md,
  },
  inputIconButton: {
    paddingHorizontal: Spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectWrapper: {
    position: 'relative',
  },
  selectField: {
    minHeight: 48,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectFieldText: {
    fontFamily: FontFamily.secondary,
    fontSize: Typography.sm,
    color: Colors.light.text,
  },
  selectPlaceholderText: {
    fontFamily: FontFamily.secondary,
    color: Colors.textLight,
  },
  selectArrow: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  dropdown: {
    marginTop: Spacing.sm,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    overflow: 'hidden',
  },
  dropdownItem: {
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  dropdownItemSelected: {
    backgroundColor: Colors.blueMedium,
  },
  dropdownItemText: {
    fontFamily: FontFamily.secondary,
    fontSize: Typography.sm,
    color: Colors.light.text,
  },
  dropdownItemTextSelected: {
    fontFamily: FontFamily.secondary,
    color: Colors.white,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  halfCard: {
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.xs,
  },
  actionItem: {
    flex: 1,
  },
});
