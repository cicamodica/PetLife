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
import { ArrowLeft, FileText, Upload } from 'lucide-react-native';
import * as DocumentPicker from 'expo-document-picker';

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
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={20} color="#ffffff" />
        </Pressable>

        <View>
          <Text style={styles.headerTitle}>Novo Evento Clínico</Text>
          <Text style={styles.headerSubtitle}>Pet ID: {String(petId)}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.label}>Tipo de Evento *</Text>
          <View style={styles.chipsWrap}>
            {EVENT_TYPES.map((item) => {
              const selected = eventType === item;

              return (
                <Pressable
                  key={item}
                  onPress={() => setEventType(item)}
                  style={[styles.chip, selected && styles.chipSelected]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      selected && styles.chipTextSelected,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {eventType === 'Exame' && (
          <View style={styles.card}>
            <Text style={styles.label}>Tipo de Exame *</Text>
            <View style={styles.optionList}>
              {EXAM_TYPES.map((exam) => {
                const selected = selectedExam === exam;

                return (
                  <Pressable
                    key={exam}
                    onPress={() => setSelectedExam(exam)}
                    style={[styles.optionButton, selected && styles.optionButtonSelected]}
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
          </View>
        )}

        {eventType === 'Cirurgia' && (
          <View style={styles.card}>
            <Text style={styles.label}>Tipo de Cirurgia *</Text>
            <View style={styles.optionList}>
              {SURGERY_TYPES.map((surgery) => {
                const selected = selectedSurgery === surgery;

                return (
                  <Pressable
                    key={surgery}
                    onPress={() => setSelectedSurgery(surgery)}
                    style={[styles.optionButton, selected && styles.optionButtonSelected]}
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
          </View>
        )}

        <View style={styles.card}>
          <Text style={styles.label}>Motivo *</Text>
          <TextInput
            value={reason}
            onChangeText={setReason}
            placeholder="Ex: Check-up anual, suspeita de alergia..."
            style={styles.input}
          />
        </View>

        <View style={styles.row}>
          <View style={[styles.card, styles.halfCard]}>
            <Text style={styles.label}>Data *</Text>
            <TextInput
              value={date}
              onChangeText={setDate}
              placeholder="AAAA-MM-DD"
              style={styles.input}
            />
          </View>

          <View style={[styles.card, styles.halfCard]}>
            <Text style={styles.label}>Hora *</Text>
            <TextInput
              value={time}
              onChangeText={setTime}
              placeholder="HH:mm"
              style={styles.input}
            />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Descrição Detalhada *</Text>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="Descreva os detalhes do procedimento, diagnóstico, orientações recebidas..."
            style={[styles.input, styles.textarea]}
            multiline
            textAlignVertical="top"
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Documentos</Text>

          <Pressable style={styles.uploadBox} onPress={handlePickDocuments}>
            <Upload size={36} color="#9ca3af" />
            <Text style={styles.uploadTitle}>Clique para anexar documentos</Text>
            <Text style={styles.uploadSubtitle}>PDF, JPG ou PNG</Text>
          </Pressable>

          {documents.length > 0 && (
            <View style={styles.documentsList}>
              {documents.map((doc, index) => (
                <View key={`${doc.uri}-${index}`} style={styles.documentItem}>
                  <View style={styles.documentInfo}>
                    <FileText size={16} color="#0f766e" />
                    <Text style={styles.documentName}>{doc.name}</Text>
                  </View>

                  <Pressable onPress={() => removeDocument(index)}>
                    <Text style={styles.removeText}>Remover</Text>
                  </Pressable>
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={styles.actions}>
          <Pressable
            style={[styles.actionButton, styles.cancelButton]}
            onPress={() => router.back()}
          >
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </Pressable>

          <Pressable
            style={[styles.actionButton, styles.saveButton]}
            onPress={handleSubmit}
          >
            <Text style={styles.saveButtonText}>Salvar Evento</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingTop: 56,
    paddingHorizontal: 16,
    paddingBottom: 20,
    backgroundColor: '#0d9488',
    gap: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#ccfbf1',
    marginTop: 2,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
    gap: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 10,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#f3f4f6',
  },
  chipSelected: {
    backgroundColor: '#0d9488',
  },
  chipText: {
    color: '#374151',
    fontSize: 14,
    fontWeight: '500',
  },
  chipTextSelected: {
    color: '#fff',
  },
  optionList: {
    gap: 8,
  },
  optionButton: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  optionButtonSelected: {
    backgroundColor: '#ecfeff',
    borderColor: '#0d9488',
  },
  optionButtonText: {
    color: '#374151',
    fontSize: 14,
  },
  optionButtonTextSelected: {
    color: '#0f766e',
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfCard: {
    flex: 1,
  },
  input: {
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: '#111827',
  },
  textarea: {
    minHeight: 120,
  },
  uploadBox: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#d1d5db',
    borderRadius: 16,
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  uploadTitle: {
    marginTop: 10,
    fontSize: 14,
    color: '#4b5563',
  },
  uploadSubtitle: {
    marginTop: 4,
    fontSize: 12,
    color: '#6b7280',
  },
  documentsList: {
    marginTop: 12,
    gap: 8,
  },
  documentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  documentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    marginRight: 12,
  },
  documentName: {
    fontSize: 14,
    color: '#374151',
    flexShrink: 1,
  },
  removeText: {
    color: '#dc2626',
    fontSize: 13,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
  actionButton: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  saveButton: {
    backgroundColor: '#0d9488',
  },
  cancelButtonText: {
    color: '#374151',
    fontWeight: '600',
    fontSize: 15,
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});