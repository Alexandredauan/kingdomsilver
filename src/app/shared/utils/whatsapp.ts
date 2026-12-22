import { env } from '../../env/env';

/** Abre a conversa com a loja. Devolve false se o número não foi configurado. */
export function enviarWhatsApp(mensagem: string): boolean {
  if (!env.whatsapp) return false;
  window.open(`https://wa.me/${env.whatsapp}?text=${encodeURIComponent(mensagem)}`, '_blank', 'noopener');
  return true;
}
