/* ============================================================
   CONFIGURAÇÃO — edite só este arquivo antes de publicar
   ============================================================ */
window.CONFIG = {
  // Link do checkout criado na Cakto (Produtos > seu produto > Links de pagamento)
  CAKTO_CHECKOUT_URL: "https://pay.cakto.com.br/e9s6b3p_1489669",

  // ID do Pixel da Meta (Gerenciador de Eventos). Deixe vazio para não carregar o Pixel.
  META_PIXEL_ID: "1740312667449856",

  // VSL: cole a URL de incorporação (iframe src) do YouTube/Vimeo/Vturb/Panda.
  // Ex. YouTube: "https://www.youtube.com/embed/SEU_ID?autoplay=1&rel=0"
  // Vazio = mostra um espaço reservado.
  VSL_EMBED_URL: "",

  // Segundos até o botão abaixo do vídeo aparecer (0 = aparece na hora).
  // Dica: comece com 0 e só use atraso se os testes mostrarem melhora.
  CTA_DELAY_SECONDS: 0,

  // Prazo REAL da oferta de lançamento (se passar, o contador some, nada de reiniciar!).
  // Só use contador se você realmente vai subir o preço ou tirar a oferta nesse prazo.
  DEADLINE: "2026-12-31T23:59:59-03:00",
  SHOW_COUNTDOWN: true,

  // Preço atual e "preço normal" (deixe ANCHOR_PRICE vazio se não vai cobrar mais depois).
  PRICE: "9,90",
  ANCHOR_PRICE: "",

  // Endpoint que recebe os leads da página de captura (Google Apps Script, Make, Zapier,
  // n8n, RD Station, MailerLite, etc.). Recebe JSON via POST. Vazio = só salva no navegador.
  LEAD_ENDPOINT: "https://formsubmit.co/ajax/japediloja@gmail.com",

  // WhatsApp/e-mail de suporte exibido no rodapé
  SUPPORT: "japediloja@gmail.com",
  BRAND: "Verão IA 50"
};
