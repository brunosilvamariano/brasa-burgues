import { PIX_RECEIVER } from './checkout.ts';
function field(id: string, value: string) {
  return id + String(value.length).padStart(2, '0') + value;
}
// CRC-16/CCITT-FALSE checksum required by BR Code (not a payment confirmation).
export function pixChecksum(value: string) {
  let crc = 0xffff;
  for (const character of value) {
    crc ^= character.charCodeAt(0) << 8;
    for (let i = 0; i < 8; i++)
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}
export function pixPayload(cents: number, reference: string) {
  if (!Number.isSafeInteger(cents) || cents <= 0 || cents > 9999999999)
    throw Error('Valor Pix inválido.');
  const txid = reference.replace(/[^a-zA-Z0-9]/g, '').slice(0, 25) || '***';
  const body =
    field('00', '01') +
    field('26', field('00', 'br.gov.bcb.pix') + field('01', PIX_RECEIVER.key)) +
    field('52', '0000') +
    field('53', '986') +
    field('54', (cents / 100).toFixed(2)) +
    field('58', 'BR') +
    field('59', PIX_RECEIVER.name) +
    field('60', PIX_RECEIVER.city) +
    field('62', field('05', txid)) +
    '6304';
  return body + pixChecksum(body);
}
