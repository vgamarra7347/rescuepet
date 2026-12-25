export type Categoria = 'Perro' | 'Gato' | 'Silvestre';
export type Urgencia = 'Alta' | 'Media' | 'Baja';
export type Estado = 'Rescatado' | 'En Tratamiento' | 'En Adopción' | 'Adoptado';

// Mismos campos y valores que el modelo Rescate del backend (Actividad 8)
export interface Rescate {
  _id: string;
  titulo: string;
  categoria: Categoria;
  descripcion: string;
  ubicacion?: string;
  urgencia: Urgencia;
  estado: Estado;
}

// Lo que se envía en POST y PUT: todo menos el _id, que lo pone MongoDB
export type DatosRescate = Omit<Rescate, '_id'>;

export const CATEGORIAS: Categoria[] = ['Perro', 'Gato', 'Silvestre'];
export const URGENCIAS: Urgencia[] = ['Alta', 'Media', 'Baja'];
export const ESTADOS: Estado[] = ['Rescatado', 'En Tratamiento', 'En Adopción', 'Adoptado'];

// Clases del UI Kit (Actividad 5) y del layout (Actividad 6) para cada valor
export const BADGE_URGENCIA: Record<Urgencia, string> = {
  Alta: 'badge-alta',
  Media: 'badge-media',
  Baja: 'badge-baja',
};

export const BADGE_ESTADO: Record<Estado, string> = {
  Rescatado: 'badge-en-rescate',
  'En Tratamiento': 'badge-veterinaria',
  'En Adopción': 'badge-refugio',
  Adoptado: 'badge-adoptado',
};

export const SEGMENTO_ESTADO: Record<Estado, string> = {
  Rescatado: 'seg-rescate',
  'En Tratamiento': 'seg-veterinaria',
  'En Adopción': 'seg-refugio',
  Adoptado: 'seg-adoptado',
};

export const ICONO_CATEGORIA: Record<Categoria, string> = {
  Perro: '#i-dog',
  Gato: '#i-cat',
  Silvestre: '#i-paw',
};

// Código corto para mostrar en pantalla: los últimos 4 caracteres del _id
export function codigoCaso(id: string): string {
  return '#' + id.slice(-4).toUpperCase();
}

// Los primeros 8 caracteres de un ObjectId guardan la fecha de creación en segundos
export function fechaReporte(id: string): Date {
  return new Date(parseInt(id.substring(0, 8), 16) * 1000);
}

// Del más reciente al más antiguo, usando la fecha que trae el _id
export function masRecientes(lista: Rescate[]): Rescate[] {
  return [...lista].sort((a, b) => b._id.localeCompare(a._id));
}
