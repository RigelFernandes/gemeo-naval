export const DICIONARIO = {
  SINAIS: {
    PWR_115: '115VAC',
    PWR_12: '12VDC',
    DATA_NMEA: 'NMEA_0183'
  },
  CABOS: {
    ALIMENTACAO: '#2x1.5mm² (Alim)',
    BLINDADO: 'TTYCSLA-4',
    NMEA: '#2x0.75mm² (RS-422)'
  }
};

export const validarConexao = (fonte, alvo) => {
  return fonte === alvo; // Só permite 115 com 115, NMEA com NMEA, etc.
};

export const obterCabo = (tipo) => {
  if (tipo === DICIONARIO.SINAIS.PWR_115) return DICIONARIO.CABOS.ALIMENTACAO;
  if (tipo === DICIONARIO.SINAIS.PWR_12) return DICIONARIO.CABOS.BLINDADO;
  if (tipo === DICIONARIO.SINAIS.DATA_NMEA) return DICIONARIO.CABOS.NMEA;
  return 'Cabo Padrão';
};