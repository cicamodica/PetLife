import React, { useState, useCallback } from 'react';
import { FlatList, StyleSheet, View, Text, TouchableOpacity, Pressable, ActivityIndicator, Alert,Modal, ScrollView, Platform } from 'react-native'; 
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, Stack, useLocalSearchParams } from 'expo-router';
import { Heart, Bell } from '@/lib/lucide';
import { Colors, Spacing, Radius, Typography, IconSize} from '@/constants/theme';
import { useFocusEffect } from '@react-navigation/native'; 
import { getTreatmentsByPet,updateTreatment, deleteTreatment } from '@/lib/treatmentsApi'; 
import { MedicationCard, Medication } from '../../../../../components/medicationCard';
import DateTimePicker from '@react-native-community/datetimepicker';
import { LinearGradient } from 'expo-linear-gradient';
import { Button } from '@/components/ui/button';


export default function TreatmentsScreen() {
  const insets = useSafeAreaInsets(); 
  const router = useRouter();
  const { petId } = useLocalSearchParams<{ petId: string }>();

  const [treatments, setTreatments] = useState<Medication[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedCard, setSelectedCard] = useState<any>(null);
  const [isModalVisible, setModalVisible] = useState(false);
  const [dosesList, setDosesList] = useState<any[]>([]);

  const [showTimePicker, setShowTimePicker] = useState(false);
  const [firstDoseDate, setFirstDoseDate] = useState(new Date());

  
  const loadData = useCallback(async () => {
    if (!petId) return;
      setLoading(true);
      try {
        const data = await getTreatmentsByPet(String(petId));
          
        const hoje = new Date();
        hoje.setHours(0, 0, 0, 0);
        const safeParseDate = (dateStr: any) => {
          if (!dateStr) return { dObj: null, strBr: '' };

            let cleanStr = String(dateStr).substring(0, 10);
            cleanStr = cleanStr.replace(/,/g, '-').replace(/\//g, '-');

            const p = cleanStr.split('-');
            if (p.length !== 3) return { dObj: null, strBr: '' };

            let year: string, month: string, day: string;

            if (p[0].length === 4) {
               [year, month, day] = p;
            } else if (p[2].length === 4) {
               [day, month, year] = p;
            } else {
              return { dObj: null, strBr: '' };
            }

            return {
              dObj: new Date(`${year}-${month}-${day}T00:00:00`),
              strBr: `${day}/${month}/${year}`,
            };
          };

        const formatted = data.flatMap((item: any) => {
            const inicioGlobal = safeParseDate(item.data_inicio);
            
            // EXTRAÇÃO DE DURAÇÃO E RECORRÊNCIA
            const durMatch = item.duracao_uso ? item.duracao_uso.match(/(\d+)\s*(.*)/) : null;
            const durAmt = durMatch ? parseInt(durMatch[1], 10) : 0;
            const durUnit = durMatch ? durMatch[2].toLowerCase() : '';

            const recMatch = item.recorrencia ? item.recorrencia.match(/(\d+)\s*(.*)/) : null;
            const recAmt = recMatch ? parseInt(recMatch[1], 10) : 0;
            const recUnit = recMatch ? recMatch[2].toLowerCase() : '';

            // CÁLCULO DE DOSES POR CICLO
            let totalDoses = 0;
            if (durAmt > 0 && item.frequencia_horas) {
              let horasTotais = 0;
              if (durUnit.startsWith('dia')) horasTotais = durAmt * 24;
              else if (durUnit.startsWith('semana')) horasTotais = durAmt * 24 * 7;
              else if (durUnit.startsWith('mes')) horasTotais = durAmt * 24 * 30;
              
              if (horasTotais > 0) totalDoses = Math.ceil(horasTotais / Number(item.frequencia_horas));
            }

            const ciclosTotais = item.ciclos && item.ciclos > 1 ? item.ciclos : 1;
            const cardsGerados = [];

            // GERAÇÃO INDIVIDUAL POR CICLO
            for (let i = 1; i <= ciclosTotais; i++) {
              //  CÁLCULO DA DATA DE INÍCIO DESTE CICLO 
              let cycleStartObj = inicioGlobal.dObj ? new Date(inicioGlobal.dObj) : null;
              
              if (cycleStartObj && i > 1 && recAmt > 0) {
                const saltos = i - 1;
                if (recUnit.startsWith('dia')) cycleStartObj.setDate(cycleStartObj.getDate() + (saltos * recAmt));
                else if (recUnit.startsWith('semana')) cycleStartObj.setDate(cycleStartObj.getDate() + (saltos * recAmt * 7));
                else if (recUnit.startsWith('mes')) cycleStartObj.setMonth(cycleStartObj.getMonth() + (saltos * recAmt));
              }

              // CÁLCULO DA DATA DE TÉRMINO DESTE CICLO 
              let cycleEndObj = cycleStartObj ? new Date(cycleStartObj) : null;
              if (cycleEndObj && durAmt > 0) {
                if (durUnit.startsWith('dia')) cycleEndObj.setDate(cycleEndObj.getDate() + durAmt);
                else if (durUnit.startsWith('semana')) cycleEndObj.setDate(cycleEndObj.getDate() + (durAmt * 7));
                else if (durUnit.startsWith('mes')) cycleEndObj.setMonth(cycleEndObj.getMonth() + durAmt);
              } else {
                cycleEndObj = null; // Só fica nulo se for Uso Contínuo de verdade
              }

              
              const dataFimVisual = cycleEndObj 
                ? `Até ${String(cycleEndObj.getDate()).padStart(2,'0')}/${String(cycleEndObj.getMonth()+1).padStart(2,'0')}/${cycleEndObj.getFullYear()}`
                : 'Uso contínuo';

              
              const historyData = item.historico_doses ? item.historico_doses[`ciclo_${i}`] : [];
              const dosesTomadas = historyData ? historyData.filter((d: any) => d.taken).length : 0;

              // DEFINIÇÃO DAS TAGS 
              let tagStatus = 'Em andamento';
              if (cycleStartObj && hoje < cycleStartObj) {
                tagStatus = 'A iniciar';
              } else if ((cycleEndObj && hoje > cycleEndObj) || (totalDoses > 0 && dosesTomadas === totalDoses)) {
                tagStatus = 'Encerrado';
              }

              cardsGerados.push({
                id: `${item.id}-ciclo-${i}`,
                medicamento: item.medicamento,
                dose: item.dose,
                frequencia_horas: String(item.frequencia_horas),
                type: tagStatus, 
                data_fim: item.data_fim,
                endDate: dataFimVisual, 
                cycleIndex: i,
                totalCycles: ciclosTotais,
                totalDoses: totalDoses,
                dosesTaken: dosesTomadas,
                rawTreatment: item, 
                cycleStartDate: cycleStartObj ? cycleStartObj.toISOString() : null,
              });
            }

            return cardsGerados;
          });

          setTreatments(formatted);
        } catch (error) {
          
          console.log(" ERRO AO CARREGAR LISTA:", error);
          
          Alert.alert('Erro', 'Não foi possível carregar os medicamentos.');
        } finally {
          setLoading(false);
        }
      }, [petId]);

useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData]) 
  );

  // Abre o Modal e prepara as doses
  const handleOpenModal = (cardData: any) => {
    setSelectedCard(cardData);
    
    // 1. Identifica se é uso contínuo
    const isContinuous = !cardData.rawTreatment.data_fim;
    
    // 2. Define a chave do histórico e a quantidade de doses
    // Se for contínuo, usamos uma chave fixa 'ciclo_1' e mostramos 7 dias
    const historyKey = isContinuous ? 'ciclo_1' : `ciclo_${cardData.cycleIndex}`;
    
    // Se for contínuo, calculamos as doses para 7 dias baseado na frequência
    // Ex: Se for a cada 12h, são 2 doses por dia * 7 dias = 14 doses.
    let totalDosesToShow = cardData.totalDoses;
    
    if (isContinuous) {
      const dosesPorDia = 24 / (cardData.rawTreatment.frequencia_horas || 24);
      totalDosesToShow = Math.ceil(dosesPorDia * 7); 
    }

    const history = cardData.rawTreatment.historico_doses?.[historyKey] || [];
    
    // 3. Gera as caixinhas
    const generatedDoses = [];
    for (let i = 0; i < totalDosesToShow; i++) {
      generatedDoses.push({
        index: i,
        taken: history[i]?.taken || false,
        time: history[i]?.time || null,
      });
    }

    setDosesList(generatedDoses);
    setModalVisible(true);
  };
  // Função limpa para enviar ao banco
  const saveDosesToDb = async (newDoses: any[]) => {
    try {
      const updatedTreatment = { ...selectedCard.rawTreatment };
      if (!updatedTreatment.historico_doses) updatedTreatment.historico_doses = {};
      updatedTreatment.historico_doses[`ciclo_${selectedCard.cycleIndex}`] = newDoses;
      await updateTreatment(selectedCard.rawTreatment.id, updatedTreatment);
      loadData(); // Atualiza as tags e a barra de progresso no fundo
    } catch (error) {
      console.log("Erro ao salvar histórico:", error);
    }
  };

  // Verifica as datas antes de deixar abrir o relógio
  const handleTryStartFirstDose = () => {
    // Se não tiver data salva, só abre o relógio direto
    if (!selectedCard?.cycleStartDate) {
      setFirstDoseDate(new Date());
      setShowTimePicker(true);
      return;
    }

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const dataPlanejada = new Date(selectedCard.cycleStartDate);
    dataPlanejada.setHours(0, 0, 0, 0);

    // Formata para DD/MM/AAAA para exibir na mensagem
    const dataFormatada = `${String(dataPlanejada.getDate()).padStart(2, '0')}/${String(dataPlanejada.getMonth() + 1).padStart(2, '0')}/${dataPlanejada.getFullYear()}`;

    // TENTOU INICIAR ANTES DO DIA
    if (hoje < dataPlanejada) {
      Alert.alert(
        'Tratamento Futuro', 
        `Esse tratamento deve iniciar apenas no dia ${dataFormatada}.`
      );
      return; // Bloqueia e não abre o relógio
    }

    
    const openPicker = () => {
      setFirstDoseDate(new Date());
      setShowTimePicker(true);
    };

    // TENTOU INICIAR ATRASADO
    if (hoje > dataPlanejada) {
      Alert.alert(
        'Atenção',
        `Você está iniciando este tratamento após a data recomendada (${dataFormatada}). Deseja alterar a data inicial para hoje?`,
        [
          {
            text: 'Não, seguir normal',
            style: 'cancel',
            onPress: openPicker,
          },
          {
            text: 'Sim, atualizar para hoje',
            onPress: async () => {
              try {
                
                const d = new Date();
                const todayStr = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
                
                const updatedTreatment = { ...selectedCard.rawTreatment, data_inicio: todayStr };
                
                
                await updateTreatment(selectedCard.rawTreatment.id, updatedTreatment);
                
                
                loadData(); 
                openPicker();
              } catch (error) {
                console.log("Erro ao atualizar data de início", error);
              }
            }
          }
        ]
      );
      return;
    }

    // ESTÁ NO DIA EXATO
    openPicker();
  };

  const handleDeleteTreatment = (id: string | number) => {
    Alert.alert(
      "Excluir Medicamento",
      "Tem certeza que deseja excluir este tratamento? Todo o histórico de doses será perdido e isso não pode ser desfeito.",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive", // No iOS deixa o texto vermelho
          onPress: async () => {
            try {
              await deleteTreatment(id);
              loadData(); // Recarrega a lista para o card sumir da tela
            } catch (error) {
              console.log("Erro ao excluir:", error);
              Alert.alert("Erro", "Não foi possível excluir o medicamento.");
            }
          }
        }
      ]
    );
  };

  const handleToggleDose = (index: number) => {
    // Bloqueia se tentar clicar na dose 0 sem definir o horário primeiro
    if (index === 0 && !dosesList[0].time) return;

    const newDoses = [...dosesList];
    const isNowTaken = !newDoses[index].taken;
    newDoses[index].taken = isNowTaken;
    
    if (isNowTaken) {
      newDoses[index].time = new Date().toISOString();
    } else {
      newDoses[index].time = null; // Desmarcou a dose atual
      
      // Limpa os horários projetados das próximas se desmarcar a Dose 1
      if (index === 0) {
        for (let i = 1; i < newDoses.length; i++) {
          if (!newDoses[i].taken) {
            newDoses[i].time = null;
          }
        }
      }
    }

    // Agora essas duas linhas estão dentro da função corretamente!
    setDosesList(newDoses);
    saveDosesToDb(newDoses);
  };

  // Quando o usuário ESCOLHE O HORÁRIO no relógio para a Dose 0
  const handleTimePicked = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') setShowTimePicker(false);
    if (selectedDate && event.type !== 'dismissed') {
      const newDoses = [...dosesList];
      
      // Marca a primeira dose como tomada no horário escolhido
      newDoses[0].taken = true;
      newDoses[0].time = selectedDate.toISOString();

      const freqHoras = Number(selectedCard.frequencia_horas);
      
      // Calcula as próximas doses baseadas NESTA hora escolhida
      for (let i = 1; i < newDoses.length; i++) {
        if (!newDoses[i].taken) {
          const nextTime = new Date(selectedDate.getTime() + (i * freqHoras * 60 * 60 * 1000));
          newDoses[i].time = nextTime.toISOString();
        }
      }

      setDosesList(newDoses);
      saveDosesToDb(newDoses);

    } else if (Platform.OS === 'ios' && event.type === 'dismissed') {
      setShowTimePicker(false);
    }
  };

  
  return (
    <>
    <Stack.Screen options={{ headerShown: false }} />
    <View style={styles.container}>
      
      {/* === CABEÇALHO BRANCO (PET LIFE) === */}
      <View style={[styles.whiteHeader, { paddingTop: insets.top + Spacing.md }]}>
        <View style={styles.logoRow}>
          <View style={styles.logoCircle}>
            <Heart size={IconSize.lg} color={Colors.orangeMedium} fill={Colors.orangeMedium} />
          </View>
          <View style={styles.logoTextRow}>
            <Text style={styles.logoPet}>Pet </Text>
            <Text style={styles.logoLife}>Life</Text>
          </View>
          {/* Notificações*/}
        </View>
        <Pressable style={styles.bellWrap} hitSlop={12}>
          <Bell size={IconSize.lg + 2} color={Colors.textMuted} strokeWidth={2} />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>4</Text>
          </View>
        </Pressable>
      </View>


      {/* === CABEÇALHO DEGRADÊ === */}
      <LinearGradient 
        colors={['#FF7A00', '#E52E71', '#5B51D8']} // Do Laranja para Rosa para Azul
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradientHeader}
      >
        <View style={styles.headerTopRow}>
          <TouchableOpacity onPress={() => router.back()}>
            <Feather name="arrow-left" size={IconSize.lg} color={Colors.white}/>
          </TouchableOpacity>
          
          <Button
            title="Adicionar"
            onPress={() =>
              router.push({
                pathname: '/shared/pets/[petId]/treatments/add-treatment',
                params: { petId: String(petId) },
              })
            }
            variant="whiteOutline"
            size="sm"
            leftIcon={<Feather name="plus" size={16} color={Colors.orangeMedium} />}
            fullWidth={false}
          />
        </View>

        <View style={styles.headerTitleRow}>
          <MaterialCommunityIcons name="pill" size={IconSize.lg} color={Colors.white} style={styles.pillIcon} />
          <Text style={styles.headerTitle}>Medicamentos</Text>
        </View>
        <Text style={styles.headerSubtitle}>Luna</Text>
      </LinearGradient>


      {/* === LISTA MEDICAMENTOS === */}
      {loading ? (
        <ActivityIndicator size="large" color={Colors.pinkMedium} style={{ marginTop: Spacing.xxl }} />
      ) : (
      <FlatList
        data={treatments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MedicationCard 
      data={item}
      onPress={() => handleOpenModal(item)} 
      onEdit={() => {
        router.push({
          pathname: '/shared/pets/[petId]/treatments/add-treatment',
          params: { 
            petId: String(petId),
            treatmentId: String(item.rawTreatment.id), 
            initialData: JSON.stringify(item) 
          },
        });
      }}
      onDelete={() => handleDeleteTreatment(item.rawTreatment.id)}
     
    />}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      ListEmptyComponent={
            <Text style={{ textAlign: 'center', color: Colors.textMuted, marginTop: 40 }}>
              Nenhum medicamento registrado ainda.
            </Text>
          }
        />
      )}
      {/* === MODAL DE CONTROLE DE DOSES === */}
      <Modal visible={isModalVisible} transparent animationType="slide">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: Colors.white, padding: 20, borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: '80%' }}>
            
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <Text style={styles.modalTitle}>
  {selectedCard?.medicamento} {!selectedCard?.rawTreatment?.data_fim ? '(Semanal)' : `- Ciclo ${selectedCard?.cycleIndex}`}
</Text>
              <TouchableOpacity onPress={() => { setModalVisible(false); loadData(); }} hitSlop={15}>
                <Feather name="x" size={24} color={Colors.textMuted} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {dosesList.map((dose, i) => {
                // Formata a data para mostrar bonito na tela
                let timeString = 'Pendente';
                if (dose.time) {
                  const d = new Date(dose.time);
                  timeString = `${d.getDate().toString().padStart(2,'0')}/${(d.getMonth()+1).toString().padStart(2,'0')} às ${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}`;
                }

                return (
                  <TouchableOpacity 
                    key={i} 
                    onPress={() => handleToggleDose(i)}
                    style={{ 
                      flexDirection: 'row', alignItems: 'center', paddingVertical: 15, 
                      borderBottomWidth: 1, borderBottomColor: Colors.border 
                    }}
                  >
                    {/* Checkbox Visual */}
                    <View style={{ 
                      width: 24, height: 24, borderRadius: 6, borderWidth: 2, 
                      borderColor: dose.taken ? Colors.pinkMedium : Colors.textMuted,
                      backgroundColor: dose.taken ? Colors.pinkMedium : 'transparent',
                      alignItems: 'center', justifyContent: 'center', marginRight: 15
                    }}>
                      {dose.taken && <Feather name="check" size={16} color="white" />}
                    </View>

                    <View>
                      <Text style={{ fontSize: 16, fontWeight: 'bold', color: dose.taken ? Colors.textMuted : Colors.black, textDecorationLine: dose.taken ? 'line-through' : 'none' }}>
                        Dose {i + 1}
                      </Text>
                      
                      {/* BOTÃO DE DEFINIR HORA (APENAS DOSE 0) */}
                      {i === 0 && !dose.time ? (
                        <TouchableOpacity 
                          style={{ backgroundColor: Colors.border, paddingHorizontal: 12, paddingVertical: 6, borderRadius: Radius.sm, marginTop: 4 }}
                          onPress={handleTryStartFirstDose}
                           
                        >
                          <Text style={{ fontSize: 12, color: Colors.black, fontWeight: 'bold' }}>Definir Primeiro Horário</Text>
                        </TouchableOpacity>
                      ) : (
                        <Text style={{ fontSize: 12, color: dose.time ? Colors.pinkMedium : Colors.textMuted, marginTop: 2 }}>
                          {timeString}
                        </Text>
                      )}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
            {/*  RELÓGIO E CONFIRMAÇÃO  */}
            {showTimePicker && (
              <View style={{ 
                position: 'absolute', 
                bottom: 0, 
                left: 0, 
                right: 0,
                backgroundColor: '#ffffff', 
                padding: 20, 
                borderTopLeftRadius: 24,
                borderTopRightRadius: 24,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: -4 },
                shadowOpacity: 0.15,
                shadowRadius: 10,
                elevation: 10,
                alignItems: 'center',
                zIndex: 1000 
              }}>
                <View style={{ width: 40, height: 4, backgroundColor: '#E0E0E0', borderRadius: 2, marginBottom: 15 }} />
                
                <Text style={{ fontWeight: 'bold', marginBottom: 10, color: '#000000', fontSize: Typography.md }}>
                  Deslize para escolher a hora:
                </Text>

                <DateTimePicker
                  value={firstDoseDate}
                  mode="time"
                  is24Hour={true}
                  display="spinner" 
                  themeVariant="light" 
                  textColor="#000000" 
                  style={{ height: 130, width: '100%' }} 
                  onChange={(event, date) => {
                    if (date) setFirstDoseDate(date); 
                    if (Platform.OS === 'android') {
                      handleTimePicked(event, date);
                    }
                  }}
                />

                {Platform.OS === 'ios' && (
                  <TouchableOpacity
                    style={{
                      marginTop: 10,
                      backgroundColor: Colors.pinkMedium,
                      paddingVertical: 14,
                      paddingHorizontal: 40,
                      borderRadius: Radius.md,
                      width: '100%',
                      alignItems: 'center'
                    }}
                    onPress={() => {
                      handleTimePicked({ type: 'set' }, firstDoseDate);
                      setShowTimePicker(false); 
                    }}
                  >
                    <Text style={{ color: 'white', fontWeight: 'bold', fontSize: Typography.md }}>
                      Confirmar Horário
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            )}

          </View>
        </View>
      </Modal>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F5F7FA' 
  },
  
  // Estilos da Barra Branca 
  whiteHeader: {
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  logoCircle: {
    width: 44, height: 44, borderRadius: Radius.pill, backgroundColor: Colors.white,
    alignItems: 'center', justifyContent: 'center',
  },
  logoTextRow: { flexDirection: 'row', alignItems: 'baseline' },
  logoPet: { fontSize: Typography.xxl - 2, fontWeight: '700', color: Colors.orangeMedium },
  logoLife: { fontSize: Typography.xxl - 2, fontWeight: '700', color: Colors.pinkMedium },
  bellWrap: { position: 'relative', padding: Spacing.xs },
  badge: {
    position: 'absolute', top: -2, right: -2, minWidth: 20, height: 20,
    borderRadius: Radius.pill, backgroundColor: Colors.pinkMedium,
    alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.xs,
  },
  badgeText: { color: Colors.white, fontSize: 11, fontWeight: '700' },

  // Estilos da Barra Rosa
  gradientHeader: { 
    paddingHorizontal: Spacing.xl, 
    paddingTop: Spacing.xl, 
    paddingBottom: Spacing.xl 
  },
  headerTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.xl },
  newButton: { backgroundColor: Colors.white, flexDirection: 'row', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, borderRadius: Radius.pill },
  newButtonText: { color: Colors.pinkMedium, fontWeight: 'bold', marginLeft: 6 },
  headerTitleRow: { flexDirection: 'row', alignItems: 'center' },
  pillIcon: { marginRight: Spacing.sm, transform: [{ rotate: '45deg' }] },
  headerTitle: { color: Colors.white, fontSize: Typography.xxl, fontWeight: 'bold' },
  headerSubtitle: { color: Colors.white, fontSize: Typography.sm, fontWeight: '600', marginTop: Spacing.xs },
  
  // Estilos da Lista
  listContainer: { padding: Spacing.xl },
modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.black, 
    flex: 1,
  },
});