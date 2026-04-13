import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  Alert,
  ScrollView,
} from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { ArrowLeft, FileText, Upload } from '@/lib/lucide';
import * as DocumentPicker from 'expo-document-picker';
import { HomeHeader } from '@/components/home-header';
import { Button } from '@/components/ui/button';
import { Colors, Spacing, Typography, Radius } from '@/constants/theme';
import { Card, CardContent } from '@/components/ui/card';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontFamily } from '@/constants/theme'


const EVENT_TYPES = [
  'Consulta',
  'Exame',
  'Retorno',
  'Internação',
  'Cirurgia',
] as const;

const EXAM_TYPES = [
  'Hemograma Completo',
  'Exame de Urina',
  'Exame de Fezes',
  'Ultrassonografia',
  'Raio-X',
  'Ecocardiograma',
  'Eletrocardiograma',
  'Bioquímica Sanguínea',
  'Teste de Alergia',
  'Outros',
];

const SURGERY_TYPES = [
  'Castração',
  'Esterilização',
  'Remoção de Tumor',
  'Cirurgia Ortopédica',
  'Cirurgia Dentária',
  'Cesariana',
  'Cirurgia de Hérnia',
  'Remoção de Corpo Estranho',
  'Outros',
];

type EventType = (typeof EVENT_TYPES)[number];

type PickedDocument = {
  name: string;
  uri: string;
  mimeType?: string;
};

export default function AddHistoryScreen() {
  const { petId } = useLocalSearchParams<{ petId: string }>();
  const router = useRouter();

  const [eventType, setEventType] = useState<EventType | ''>('');
  const [isEventTypeOpen, setIsEventTypeOpen] = useState(false);
  const [selectedExam, setSelectedExam] = useState('');
  const [selectedSurgery, setSelectedSurgery] = useState('');
  const [reason, setReason] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [description, setDescription] = useState('');
  const [documents, setDocuments] = useState<PickedDocument[]>([]);

  const handlePickDocuments = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      multiple: true,
      type: ['application/pdf', 'image/*'],
      copyToCacheDirectory: true,
    });

    if (result.canceled) return;

    const newDocs: PickedDocument[] = result.assets.map((asset) => ({
      name: asset.name,
      uri: asset.uri,
      mimeType: asset.mimeType,
    }));

    setDocuments((prev) => [...prev, ...newDocs]);
  };

  const removeDocument = (index: number) => {
    setDocuments((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!eventType || !reason || !date || !time || !description) {
      Alert.alert('Campos obrigatórios', 'Preencha todos os campos obrigatórios.');
      return;
    }

    if (eventType === 'Exame' && !selectedExam) {
      Alert.alert('Campo obrigatório', 'Selecione o tipo de exame.');
      return;
    }

    if (eventType === 'Cirurgia' && !selectedSurgery) {
      Alert.alert('Campo obrigatório', 'Selecione o tipo de cirurgia.');
      return;
    }

    const formattedDateTime = `${date} às ${time}`;
    const documentNames = documents.map((doc) => doc.name);

    let payload;

    if (eventType === 'Exame') {
      payload = {
        entity: 'exam',
        data: {
          id: `exam-${Date.now()}`,
          petId: String(petId),
          type: selectedExam || 'Exame',
          date: formattedDateTime,
          notes: `${reason}\n\n${description}`,
          documents: documentNames,
        },
      };
    } else {
      payload = {
        entity: 'clinicalEvent',
        data: {
          id: `event-${Date.now()}`,
          petId: String(petId),
          type: eventType,
          date: formattedDateTime,
          description: `${reason}\n\n${description}${
            eventType === 'Cirurgia' && selectedSurgery
              ? `\n\nTipo: ${selectedSurgery}`
              : ''
          }`,
          documents: documentNames,
        },
      };
    }

    console.log('Payload do formulário:', payload);

    Alert.alert('Sucesso', `${eventType} adicionado com sucesso!`, [
      {
        text: 'OK',
        onPress: () => router.back(),
      },
    ]);
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <View style={styles.homeHeaderWrapper}>
              <HomeHeader notificationCount={4} />
            </View>

            <View style={styles.container}>
                <View style={styles.header}>
                  <Pressable style={styles.backButton} onPress={() => router.back()}>
                    <ArrowLeft size={20} color="#ffffff" />
                  </Pressable>

                  <View>
                    <View style={styles.titleRow}>
                      <FileText size={22} color={Colors.white} />
                      <Text style={styles.headerTitle}>Novo Evento Clínico</Text>
                    </View>
                    
                    <Text style={styles.headerSubtitle}>Pet ID: {String(petId)}</Text>
                  </View>
              </View>

  <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            <Card>
              <CardContent style={styles.sectionContent}>
                <Text style={styles.label}>Tipo de Evento *</Text>
                <View style={styles.selectWrapper}>
                  <Pressable
                    style={styles.selectField}
                    onPress={() => setIsEventTypeOpen((prev) => !prev)}
                  >
                    <Text
                      style={[
                        styles.selectFieldText,
                        !eventType && styles.selectPlaceholderText,
                      ]}
                    >
                      {eventType || 'Selecione o tipo de evento'}
                    </Text>
                    <Text style={styles.selectArrow}>{isEventTypeOpen ? '▲' : '▼'}</Text>
                  </Pressable>

                  {isEventTypeOpen && (
                    <View style={styles.dropdown}>
                      {EVENT_TYPES.map((item) => {
                        const selected = eventType === item;

                        return (
                          <Pressable
                            key={item}
                            onPress={() => {
                              setEventType(item);
                              setIsEventTypeOpen(false);
                            }}
                            style={[
                              styles.dropdownItem,
                              selected && styles.dropdownItemSelected,
                            ]}
                          >
                            <Text
                              style={[
                                styles.dropdownItemText,
                                selected && styles.dropdownItemTextSelected,
                              ]}
                            >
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

            {eventType === 'Exame' && (
              <Card>
                <CardContent style={styles.sectionContent}>
                  <Text style={styles.label}>Tipo de Exame *</Text>

                  <View style={styles.optionList}>
                    {EXAM_TYPES.map((exam) => {
                      const selected = selectedExam === exam;

                      return (
                        <Pressable
                          key={exam}
                          onPress={() => setSelectedExam(exam)}
                          style={[
                            styles.optionButton,
                            selected && styles.optionButtonSelected,
                          ]}
                        >
                          <Text
                            style={[
                              styles.optionButtonText,
                              selected && styles.optionButtonTextSelected,
                            ]}
                          >
                            {exam}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </CardContent>
              </Card>
            )}

            {eventType === 'Cirurgia' && (
              <Card>
                <CardContent style={styles.sectionContent}>
                  <Text style={styles.label}>Tipo de Cirurgia *</Text>

                  <View style={styles.optionList}>
                    {SURGERY_TYPES.map((surgery) => {
                      const selected = selectedSurgery === surgery;

                      return (
                        <Pressable
                          key={surgery}
                          onPress={() => setSelectedSurgery(surgery)}
                          style={[
                            styles.optionButton,
                            selected && styles.optionButtonSelected,
                          ]}
                        >
                          <Text
                            style={[
                              styles.optionButtonText,
                              selected && styles.optionButtonTextSelected,
                            ]}
                          >
                            {surgery}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardContent style={styles.sectionContent}>
                <Text style={styles.label}>Motivo *</Text>
                <TextInput
                  value={reason}
                  onChangeText={setReason}
                  placeholder="Ex: Check-up anual, suspeita de alergia..."
                  placeholderTextColor={Colors.textLight}
                  style={styles.input}
                />
              </CardContent>
            </Card>

            <View style={styles.row}>
              <Card style={styles.halfCard}>
                <CardContent style={styles.sectionContent}>
                  <Text style={styles.label}>Data *</Text>
                  <TextInput
                    value={date}
                    onChangeText={setDate}
                    placeholder="AAAA-MM-DD"
                    placeholderTextColor={Colors.textLight}
                    style={styles.input}
                  />
                </CardContent>
              </Card>

              <Card style={styles.halfCard}>
                <CardContent style={styles.sectionContent}>
                  <Text style={styles.label}>Hora *</Text>
                  <TextInput
                    value={time}
                    onChangeText={setTime}
                    placeholder="HH:mm"
                    placeholderTextColor={Colors.textLight}
                    style={styles.input}
                  />
                </CardContent>
              </Card>
            </View>

            <Card>
              <CardContent style={styles.sectionContent}>
                <Text style={styles.label}>Descrição Detalhada *</Text>
                <TextInput
                  value={description}
                  onChangeText={setDescription}
                  placeholder="Descreva os detalhes do procedimento, diagnóstico, orientações recebidas..."
                  placeholderTextColor={Colors.textLight}
                  style={[styles.input, styles.textarea]}
                  multiline
                  textAlignVertical="top"
                />
              </CardContent>
            </Card>

            <Card>
              <CardContent style={styles.sectionContent}>
                <Text style={styles.label}>Documentos</Text>

                <Pressable style={styles.uploadBox} onPress={handlePickDocuments}>
                  <Upload size={36} color={Colors.textLight} />
                  <Text style={styles.uploadTitle}>Clique para anexar documentos</Text>
                  <Text style={styles.uploadSubtitle}>PDF, JPG ou PNG</Text>
                </Pressable>

                {documents.length > 0 && (
                  <View style={styles.documentsList}>
                    {documents.map((doc, index) => (
                      <View key={`${doc.uri}-${index}`} style={styles.documentItem}>
                        <View style={styles.documentInfo}>
                          <FileText size={16} color={Colors.greenMedium} />
                          <Text style={styles.documentName}>{doc.name}</Text>
                        </View>

                        <Pressable onPress={() => removeDocument(index)}>
                          <Text style={styles.removeText}>Remover</Text>
                        </Pressable>
                      </View>
                    ))}
                  </View>
                )}
              </CardContent>
            </Card>

           <View style={styles.actions}>
            <View style={styles.actionItem}>
              <Button
                title="Cancelar"
                onPress={() => router.back()}
                variant="outline"
                size="sm"
              />
            </View>

            <View style={styles.actionItem}>
              <Button
                title="Salvar Evento"
                onPress={handleSubmit}
                variant="default"
                size="sm"
                fullWidth={false}
                style={{ backgroundColor: Colors.greenMedium }}
                textStyle={{ color: Colors.white }}
/>
            </View>
          </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },

  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },

   homeHeaderWrapper: {
      marginHorizontal: Spacing.lg,
    },

  header: {
    paddingTop: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.lg,
    backgroundColor: Colors.greenMedium,
    gap: Spacing.lg,
  },

  actionItem: {
  flex: 1,
},

  titleRow: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: Spacing.lg,
},

  backButton: {
    width: 40,
    height: 40,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },

  headerTitle: {
    fontFamily: FontFamily.primary,
    fontSize: Typography.xxl,
    color: Colors.white,
  },

  headerSubtitle: {
    fontFamily: FontFamily.secondary,
    fontSize: Typography.sm,
    color: Colors.white,
    marginTop: 2,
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
  backgroundColor: Colors.greenMedium,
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

  optionList: {
    gap: Spacing.sm,
  },

  optionButton: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.white,
  },

  optionButtonSelected: {
    backgroundColor: Colors.greenMedium,
    borderColor: Colors.greenMedium,
  },

  optionButtonText: {
    fontFamily: FontFamily.secondary,
    color: Colors.textMuted,
    fontSize: Typography.sm,
  },

  optionButtonTextSelected: {
    fontFamily: FontFamily.primary,
    color: Colors.white,
  },

  row: {
    flexDirection: 'row',
    gap: Spacing.md,
  },

  halfCard: {
    flex: 1,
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

  textarea: {
    fontFamily: FontFamily.secondary,
    minHeight: 120,
  },

  uploadBox: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: Colors.borderStrong,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.xxl,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    backgroundColor: Colors.white,
  },

  uploadTitle: {
    fontFamily: FontFamily.primary,
    marginTop: Spacing.md - 2,
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },

  uploadSubtitle: {
    fontFamily: FontFamily.secondary,
    marginTop: Spacing.xs,
    fontSize: Typography.xs,
    color: Colors.textLight,
  },

  documentsList: {
    marginTop: Spacing.md,
    gap: Spacing.sm,
  },

  documentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.light.background,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  documentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
    marginRight: Spacing.md,
  },

  documentName: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    flexShrink: 1,
  },

  removeText: {
    fontFamily: FontFamily.primary,
    color: Colors.danger,
    fontSize: Typography.xs + 1,
  },

  actions: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.xs,
  },

});