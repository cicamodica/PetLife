import type { ImageSourcePropType } from 'react-native';

export type MyPetItem = {
  id: string;
  name: string;
  breedAge: string;
  weightLabel: string;
  image: ImageSourcePropType;
};

export type PetProfile = MyPetItem & {
  species: string;
  breed: string;
  ageLabel: string;
  microchip: string;
  vetName: string;
  vaccineCount: number;
  medicineCount: number;
  healthNote: string;
  routineNote: string;
  nextVaccineLine: string;
  medicationLine: string;
  /** Preenchido a partir do JSON Server (ex.: tela do veterinário). */
  vaccineList?: ReadonlyArray<{
    name: string;
    date: string;
    nextDose?: string;
  }>;
  /** Vacinas com alerta de reforço para este pet. */
  vaccineReminderCount?: number;
  /** Quantidade de registros no diário (JSON Server). */
  diaryEntryCount?: number;
};

export const PETS: PetProfile[] = [
  {
    id: '1',
    name: 'Luna',
    breed: 'Golden Retriever',
    ageLabel: '3 anos',
    breedAge: 'Golden Retriever • 3 anos',
    weightLabel: 'Peso: 28kg',
    image: require('../assets/images/pet-of-day.png'),
    species: 'Cão',
    microchip: '982000123456789',
    vetName: 'Dr. Carlos Mendes',
    vaccineCount: 2,
    medicineCount: 1,
    healthNote: 'Última consulta em boas condições. Acompanhar peso.',
    routineNote: 'Passeios matinais e refeições às 8h e 19h.',
    nextVaccineLine: 'Próxima vacina: 2026-01-15',
    medicationLine: 'Medicamento em andamento: Antibiótico (Amoxicilina)',
  },
  {
    id: '2',
    name: 'Mingau',
    breed: 'Persa',
    ageLabel: '2 anos',
    breedAge: 'Persa • 2 anos',
    weightLabel: 'Peso: 4.5kg',
    image: require('../assets/images/pet-mingau.png'),
    species: 'Gato',
    microchip: '982000987654321',
    vetName: 'Dra. Maria Silva',
    vaccineCount: 1,
    medicineCount: 0,
    healthNote: 'Monitorar saúde dental na próxima visita.',
    routineNote: 'Arranhador e brincadeiras leves à tarde.',
    nextVaccineLine: 'Próxima vacina: 2026-03-01',
    medicationLine: 'Sem medicamento em andamento.',
  },
];

export function getPetById(id: string): PetProfile | undefined {
  return PETS.find((p) => p.id === id);
}
