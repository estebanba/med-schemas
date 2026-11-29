// ===== FIELD LIMITS =====

/**
 * Maximum lengths of the text fields (characters), the same in med-back and med-front: the forms show
 * them with a counter and stop typing at the limit; the server refuses longer values.
 *
 * Plain numbers, not `.max()` on the schemas: the server accepts an unchanged value that is longer on
 * update, so records saved before the limits existed stay editable.
 */
export const NAME = 120;
export const COMPANY_NAME = 200;
export const LONG_TEXT = 2000;

export const PACIENTE_LIMITS = {
  apellido: NAME,
  nombres: NAME,
  dni: 20,
  cuil: 20,
  sexo: 30,
  estadoCivil: 60,
  nacionalidad: 60,
  domicilio: 200,
  telefono: 40,
  email: 254,
  puesto: 120,
  hijos: 120,
  estudios: 120,
  titulos: 200,
} as const satisfies Record<string, number>;

export const EMPRESA_LIMITS = {
  nombre: COMPANY_NAME,
  cuit: 20,
  direccion: 200,
  telefono: 40,
  email: 254,
  contacto: 120,
  calificacionEmpresarial: 120,
  descripcion: 500,
} as const satisfies Record<string, number>;

/** Historia text, by path in the historia object */
export const HISTORIA_LIMITS = {
  'antecedentesPersonalesFamiliares.observaciones': LONG_TEXT,
  'antecedentesLaborales.trabajosPrevios': LONG_TEXT,
  'antecedentesLaborales.exposicionRiesgos': LONG_TEXT,
  'antecedentesLaborales.accidentesTrabajo': LONG_TEXT,
  'antecedentesLaborales.incapacidadesSecuelas': LONG_TEXT,
  'examen.observaciones': LONG_TEXT,
  'examenesComplementarios.observaciones': LONG_TEXT,
  tareasDesempenar: LONG_TEXT,
  calificacionEmpresarial: 120,
  informeHallazgos: LONG_TEXT,
} as const satisfies Record<string, number>;
