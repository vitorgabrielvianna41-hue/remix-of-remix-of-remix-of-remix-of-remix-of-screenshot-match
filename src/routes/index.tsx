import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, BadgeCheck, Check, Clock3, Eye, Layers3, ListChecks, LockKeyhole, Map, MapPin, Play, ShieldCheck, Smartphone, Trophy, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import bonusDinheiro from "@/assets/bonus-dinheiro.png.asset.json";
import bonusCodigos from "@/assets/bonus-codigos-missoes.png.asset.json";
import bonusTrofeus from "@/assets/bonus-trofeus.png.asset.json";
import bonusAtualizacoes from "@/assets/bonus-atualizacoes.png.asset.json";
import depoimentoGabriel from "@/assets/depoimento-6.png.asset.json";
import depoimentoLucas from "@/assets/depoimento-7.png.asset.json";
import depoimentoRafael from "@/assets/depoimento-8.png.asset.json";
import depoimentoMatheus from "@/assets/depoimento-9.png.asset.json";
import { VideoBackground } from "@/components/sales/video-background";
import { ProductMockup } from "@/components/sales/product-mockup";
import { VisualMap, mapSamples } from "@/components/sales/visual-map";
import { offer, formatPrice } from "@/lib/offer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({ meta: [
    { title: "150 Guias Visuais GTA 6 — Projeto 14 Finais" },
    { name: "description", content: `150 guias visuais para fazer todos os ${offer.endingCount} finais de GTA 6, por ${formatPrice(offer.priceInCents)}, com garantia de ${offer.guaranteeDays} dias. Guia independente.` },
    { property: "og:title", content: "150 Guias Visuais GTA 6 — Sua jornada, por etapas" },
    { property: "og:description", content: `150 guias visuais para fazer todos os ${offer.endingCount} finais de GTA 6. Pagamento único de ${formatPrice(offer.priceInCents)} e garantia de ${offer.guaranteeDays} dias.` },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
});

const benefits = [
  { icon: Clock3, title: "Seu tempo vale gameplay", text: "Vá ao que interessa, sem assistir a horas de vídeo para encontrar um único ponto." },
  { icon: Zap, title: "Zero enrolação", text: "Informação visual, direta e organizada. O objetivo e a rota, sem rodeios." },
  { icon: Smartphone, title: "Consulte enquanto joga", text: "Abra no celular e mantenha o foco na sua partida, não em outra tela de vídeo." },
  { icon: Map, title: "Rotas mais claras", text: "Consulte os guias e organize o caminho que pretende seguir." },
  { icon: MapPin, title: "Menos idas e vindas", text: "Acompanhe o que já consultou e o que falta na sua jornada." },
  { icon: Trophy, title: "Uma história, novas possibilidades", text: "Organize cada caminho e acompanhe os 14 desfechos até o fim." },
  { icon: ListChecks, title: "Tudo por etapas", text: "Encontre cada categoria e acompanhe sua jornada com mais organização." },
  { icon: Eye, title: "Bateu o olho, encontrou", text: "Guias visuais para consulta rápida. Mais clareza, menos procura." },
];


const bonuses = [
  { icon: ListChecks, image: bonusDinheiro.url, title: "Dinheiro", text: "12 métodos para fazer dinheiro, com o ganho publicado nas fontes." },
  { icon: Map, image: bonusCodigos.url, title: "Códigos e missões", text: "18 códigos, checklist de 91 missões e 28 coisas para não perder." },
  { icon: Trophy, image: bonusTrofeus.url, title: "Guia de troféus difíceis", text: "Dicas visuais para as conquistas que mais travam os jogadores." },
  { icon: Zap, image: bonusAtualizacoes.url, title: "Atualizações do material", text: "Receba melhorias e novos mapas adicionados ao guia, sem custo extra." },
];

const testimonials = [
  { name: "Gabriel Santos", image: depoimentoGabriel.url, quote: "Os mapas são muito bonitos. Gostei principalmente de como tá tudo separado e explicado." },
  { name: "Lucas Ferreira", image: depoimentoLucas.url, quote: "Gostei bastante de poder consultar tudo pelo celular. Não preciso abrir um monte de vídeo pra procurar uma informação." },
  { name: "Rafael Costa", image: depoimentoRafael.url, quote: "Por 10 reais veio bastante coisa kkkkk. Gostei da quantidade de mapas e da organização." },
  { name: "Matheus Oliveira", image: depoimentoMatheus.url, quote: "Os 150 guias vieram muito organizados, gostei demais. Vai facilitar muito na hora de explorar o jogo." },
];

const faqs = [
  { question: "Como recebo acesso aos 150 guias visuais?", answer: "O material é digital. Após a confirmação do pagamento, você recebe as instruções de acesso no contato informado na compra. Não há envio de produto físico." },
  { question: "Vocês entregam os 14 finais de GTA 6?", answer: `Sim. Os ${offer.guideCount} guias visuais cobrem os ${offer.endingCount} finais de GTA 6, um por um, para você fazer todos. Se algo não estiver no material, você tem ${offer.guaranteeDays} dias de garantia para pedir o reembolso.` },
  { question: "Posso usar no celular enquanto jogo?", answer: "Sim. Você pode consultar o material digital no celular, tablet ou computador e manter seu jogo aberto na tela principal." },
  { question: "O valor é mensal ou pagamento único?", answer: `É um pagamento único de ${formatPrice(offer.priceInCents)}. Não é uma assinatura e não há mensalidade. As opções de pagamento serão exibidas no checkout.` },
  { question: `Como funciona a garantia de ${offer.guaranteeDays} dias?`, answer: `Você tem ${offer.guaranteeDays} dias de garantia após a compra. Se o material não for para você, solicite o reembolso pelo canal de atendimento informado na confirmação do pedido, dentro desse prazo.` },
  { question: "Esse é um produto oficial da Rockstar Games?", answer: "Não. Este é um guia visual independente feito para jogadores, sem vínculo, afiliação ou endosso da Rockstar Games. GTA e suas marcas pertencem aos respectivos titulares. As imagens exibidas nesta página são prévias ilustrativas, não capturas do jogo nem mapas oficiais." },
];

function Brand({ footer = false }: { footer?: boolean }) {
  return <a href="#inicio" className={`brand ${footer ? "brand-footer" : ""}`} aria-label="150 Guias Visuais GTA 6, início"><span className="brand-mark">VI</span><span className="brand-name">150 GUIAS VISUAIS<small>GTA 6 · PROJETO 14 FINAIS</small></span></a>;
}

function scrollToOffer() {
  document.getElementById("oferta")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}

function PurchaseCTA({ label = "QUERO MEUS 150 GUIAS", onClick }: { label?: string; onClick?: () => void }) {
  return <Button variant="purchase" size="lg" onClick={onClick ?? scrollToOffer}>{label}<ArrowRight /></Button>;
}

function SectionTitle({ eyebrow, title, accent, description }: { eyebrow: string; title: string; accent?: string; description?: string }) {
  return <div className="section-heading"><span className="eyebrow"><span />{eyebrow}</span><h2>{title} {accent && <em>{accent}</em>}</h2>{description && <p>{description}</p>}</div>;
}

function Index() {
  const [expandedMap, setExpandedMap] = useState<number | null>(null);
  const [expandedSocial, setExpandedSocial] = useState<number | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [legal, setLegal] = useState<"privacy" | "terms" | null>(null);
  const buy = () => { if (offer.checkoutUrl) window.location.assign(offer.checkoutUrl); else setCheckoutOpen(true); };

  return <div id="inicio" className="sales-page">
    <VideoBackground />
    <header className="limited-offer-banner"><Clock3 size={18} /><span>Oferta por tempo limitado!</span></header>
    <main>
      <section className="hero-section">
        <div className="container hero-content">
          <h1 className="hero-title"><em>150 GUIAS VISUAIS PARA&nbsp;FAZER TODOS OS 14 FINAIS&nbsp;</em><br />DE GTA 6</h1>
          <p className="hero-description">Um guia visual para cada caminho, decisão e desfecho.<br className="desktop-break" /> Menos horas procurando vídeos. Mais foco na sua próxima etapa.</p>
          <ProductMockup />
          <div className="hero-purchase"><PurchaseCTA /><p>Pagamento único de <strong>{formatPrice(offer.priceInCents)}</strong><span>·</span> Sem mensalidade</p></div>
          <div className="hero-micro"><span><Zap />Acesso imediato</span><span><Map />{offer.guideCount} guias visuais</span><span><Smartphone />No celular, enquanto joga</span></div>
          <p className="preview-disclaimer">Guia independente, sem vínculo com a Rockstar Games. Imagens ilustrativas.</p>
        </div>
      </section>

      <section className="gallery-section section-space" id="previa"><div className="container"><SectionTitle eyebrow="SUA JORNADA, ORGANIZADA" title="Conheça as prévias visuais" accent="por dentro" description="Categorias organizadas para encontrar o que você precisa, quando precisa." /><div className="map-carousel" aria-label="Prévias dos mapas visuais do guia"><div className="map-carousel-track">{[...mapSamples, ...mapSamples].map((sample, i) => { const index = i % mapSamples.length; const cloned = i >= mapSamples.length; return <article className="gallery-item" key={`${sample.title}-${i}`} aria-hidden={cloned || undefined}><Button variant="preview" className="gallery-preview" aria-label={`Ampliar ${sample.title}`} tabIndex={cloned ? -1 : undefined} onClick={() => setExpandedMap(index)}><VisualMap variant={index} compact /><span className="gallery-expand"><ArrowUpRight /></span></Button><div className="gallery-caption"><span className="mini-tag">{sample.category}</span><h3>{sample.title}</h3><p>{sample.subtitle}</p></div></article>; })}</div></div><p className="gallery-note">Prévias ilustrativas do material. Sem vínculo com a Rockstar Games.</p><div className="section-purchase"><PurchaseCTA label="QUERO MEUS GUIAS VISUAIS" /></div></div></section>

      <section className="benefits-section section-space"><div className="container"><SectionTitle eyebrow="TROQUE O PLAY DO VÍDEO PELO PLAY DO JOGO" title="Menos tempo procurando." accent="Mais tempo conquistando." description="Você não precisa de mais uma maratona de vídeos. Precisa saber para onde ir." /><div className="benefit-grid">{benefits.map(({ icon: Icon, title, text }, i) => <article className={`benefit-card benefit-tone-${i % 3}`} key={title}><span className="benefit-icon"><Icon size={22} /></span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="audience-section section-space"><div className="container audience-layout"><div className="audience-title"><span className="eyebrow"><span />SEU JEITO DE JOGAR</span><h2>Este material é para quem<br /> quer <em>explorar outros caminhos em GTA 6</em></h2><p>Uma partida não precisa encerrar sua curiosidade.<br />Organize cada nova jornada.</p><div className="audience-trophy"><Trophy /><span>NÃO É SÓ ZERAR.<br /><strong>É EXPLORAR POSSIBILIDADES.</strong></span></div></div><div className="audience-list">{[{ title: "Quer acompanhar diferentes desfechos", text: "Busca uma consulta visual para organizar caminhos e decisões." }, { title: "Prefere jogar a assistir alguém jogando", text: "Não quer gastar a noite inteira procurando uma resposta em vídeos." }, { title: "Gosta de uma rota clara e objetiva", text: "Prefere consultar um guia visual e voltar direto para a ação." }, { title: "Não quer deixar nada para trás", text: "Busca uma jornada organizada, com menos idas e vindas." }].map(({ title, text }) => <div className="audience-row" key={title}><span><Check size={17} /></span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></div></section>

      <section className="mid-cta"><div className="container mid-cta-layout"><div><span className="eyebrow">O PRÓXIMO PASSO É SEU</span><h2>Pare de ficar perdido entre vídeos.<br /><em>Tenha sua próxima etapa em mãos.</em></h2><p>Leve os {offer.guideCount} guias visuais e faça todos os {offer.endingCount} finais de GTA 6.</p><PurchaseCTA label="QUERO IR DIRETO AO PONTO" /><span className="mid-price">150 guias · {formatPrice(offer.priceInCents)} · Pagamento único</span></div><ProductMockup small /></div></section>

      <section className="bonus-section section-space" id="bonus"><div className="container"><SectionTitle eyebrow="JUNTO COM SEUS GUIAS" title="Bônus exclusivos" accent="de presente" description="Materiais de apoio à exploração e às conquistas, sem pagar nada a mais. As capas exibidas são ilustrativas." /><div className="bonus-grid">{bonuses.map(({ image, title, text }, i) => <article className={`bonus-card bonus-tone-${i % 4}`} key={title}><span className="bonus-tag">BÔNUS 0{i + 1}</span><img className="bonus-image" src={image} alt={`Bônus ${i + 1}: ${title}`} loading="lazy" width={1254} height={1254} /><h3>{title}</h3><p>{text}</p><span className="bonus-free">GRÁTIS</span></article>)}</div></div></section>

      <section className="access-section section-space"><div className="container"><SectionTitle eyebrow="DO ACESSO À PARTIDA" title="Seu material pronto para consultar" accent="de onde estiver" /><div className="access-grid">{[{ icon: LockKeyhole, title: "Pagamento único", text: "Sem assinatura ou mensalidade." }, { icon: Layers3, title: "Receba seu acesso", text: "Instruções após a confirmação do pagamento." }, { icon: Smartphone, title: "Abra no seu dispositivo", text: "Celular, tablet ou computador." }, { icon: Trophy, title: "Siga sua jornada", text: "Consulte os guias a cada nova etapa." }].map(({ icon: Icon, title, text }, i) => <article className="access-step" key={title}><span className="access-icon"><Icon size={22} /></span><span className="access-number">0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="offer-section section-space" id="oferta"><div className="container"><SectionTitle eyebrow="MAIS JOGO. MENOS PROCURA." title="O que muda com os" accent="150 guias visuais" description="Um único pacote com guias para fazer todos os 14 finais de GTA 6." /><div className="offer-comparison"><div className="complete-offer"><div className="offer-ribbon"><Trophy size={15} />PROJETO 14 FINAIS · GTA 6</div><div className="offer-cover"><ProductMockup small /></div><div className="offer-inner"><span className="comparison-eyebrow">ACESSO COMPLETO</span><h3>150 GUIAS VISUAIS<span>GTA 6</span></h3><p className="offer-subtitle">150 guias. Todos os 14 finais de GTA 6.</p><div className="price"><span>R$</span><strong>10<span>,00</span></strong></div><span className="payment-note">Pagamento único · Sem mensalidade</span><ul>{[`${offer.guideCount} guias visuais para consulta rápida`, `Guias para fazer todos os ${offer.endingCount} finais`, "4 bônus exclusivos inclusos", "Acesso digital após a confirmação", "Consulte no celular, tablet ou computador", `${offer.guaranteeDays} dias de garantia`].map(text => <li key={text}><Check size={16} />{text}</li>)}</ul><PurchaseCTA label="QUERO ACESSO COMPLETO" onClick={buy} /><div className="offer-security"><LockKeyhole size={13} /><span>Material digital</span><span>·</span><ShieldCheck size={13} /><span>Garantia de {offer.guaranteeDays} dias</span></div></div></div></div></div></section>

      <section className="social-section section-space" id="provas"><div className="container"><SectionTitle eyebrow="MENSAGENS DE QUEM JÁ RECEBEU" title="O que diz" accent="quem já garantiu" description="Conversas enviadas por quem já recebeu o material." /><div className="social-carousel" aria-label="Depoimentos de clientes"><div className="social-carousel-track">{[...testimonials, ...testimonials].map((item, i) => { const index = i % testimonials.length; const cloned = i >= testimonials.length; return <article className={`social-item social-tone-${index}`} key={`${item.name}-${i}`} aria-hidden={cloned || undefined}><Button variant="preview" className="social-shot" aria-label={`Ampliar conversa de ${item.name}`} tabIndex={cloned ? -1 : undefined} onClick={() => setExpandedSocial(index)}><img src={item.image} alt={`Conversa com ${item.name}`} loading="lazy" width={1254} height={1254} /><span className="gallery-expand"><ArrowUpRight /></span></Button><div className="gallery-caption"><span className="social-name"><BadgeCheck size={14} />{item.name}</span><p className="social-quote">{item.quote}</p></div></article>; })}</div></div></div></section>

      <section className="guarantee-section"><div className="container guarantee-layout"><div className="guarantee-seal"><ShieldCheck size={24} /><strong>{offer.guaranteeDays}</strong><span>DIAS DE GARANTIA</span></div><div><span className="eyebrow">SUA COMPRA, SEM PRESSÃO</span><h2>Conheça o material<br /><em>com {offer.guaranteeDays} dias de garantia</em></h2><p>Você tem <strong>{offer.guaranteeDays} dias</strong> para conhecer o material. Se não for para você, solicite o reembolso dentro do prazo. Simples assim.</p></div></div></section>

      <section className="faq-section section-space" id="faq"><div className="container faq-container"><SectionTitle eyebrow="SEM DÚVIDAS NO CAMINHO" title="Perguntas" accent="frequentes" /><Accordion type="single" collapsible className="faq-accordion">{faqs.map((faq, i) => <AccordionItem value={`faq-${i}`} key={faq.question}><AccordionTrigger>{faq.question}</AccordionTrigger><AccordionContent>{faq.answer}</AccordionContent></AccordionItem>)}</Accordion><div className="faq-bottom"><ShieldCheck size={17} /><span>150 guias visuais. Pagamento único. {offer.guaranteeDays} dias de garantia.</span></div></div></section>
    </main>
    <footer className="site-footer"><div className="container"><div className="footer-top"><Brand footer /><span className="footer-motto">MENOS VÍDEO. <em>MAIS JOGO.</em></span><div className="footer-links"><Button variant="link" onClick={() => setLegal("terms")}>Termos de uso</Button><Button variant="link" onClick={() => setLegal("privacy")}>Privacidade</Button></div></div><div className="footer-bottom"><p>© 2026 · 150 Guias Visuais. Todos os direitos reservados.</p><p>Guia visual independente feito para jogadores. Sem vínculo oficial com a Rockstar Games.<br />GTA, Grand Theft Auto e suas marcas pertencem aos respectivos titulares. Imagens ilustrativas.</p></div></div></footer>

    <Dialog open={expandedMap !== null} onOpenChange={open => { if (!open) setExpandedMap(null); }}><DialogContent className="map-dialog"><DialogTitle>{expandedMap !== null ? mapSamples[expandedMap]?.title : "Prévia do mapa"}</DialogTitle><DialogDescription>Prévia do material do guia. Mapa conceitual, sem vínculo com a Rockstar Games.</DialogDescription>{expandedMap !== null && <VisualMap variant={expandedMap} />}</DialogContent></Dialog>
    <Dialog open={expandedSocial !== null} onOpenChange={open => { if (!open) setExpandedSocial(null); }}><DialogContent className="social-dialog"><DialogTitle>{expandedSocial !== null ? testimonials[expandedSocial]?.name : "Conversa de cliente"}</DialogTitle><DialogDescription>Relato de cliente sobre a edição anterior de mapas.</DialogDescription>{expandedSocial !== null && <img className="social-dialog-image" src={testimonials[expandedSocial]?.image} alt={`Conversa com ${testimonials[expandedSocial]?.name ?? "cliente"}`} />}</DialogContent></Dialog>
    <Dialog open={checkoutOpen} onOpenChange={setCheckoutOpen}><DialogContent><DialogTitle>A compra ainda não está disponível</DialogTitle><DialogDescription>O acesso completo custa {formatPrice(offer.priceInCents)}, com pagamento único e {offer.guaranteeDays} dias de garantia. O link de pagamento estará disponível em breve.</DialogDescription><Button variant="purchase" onClick={() => setCheckoutOpen(false)}>ENTENDI<Check /></Button></DialogContent></Dialog>
    <Dialog open={legal !== null} onOpenChange={open => { if (!open) setLegal(null); }}><DialogContent><DialogTitle>{legal === "terms" ? "Termos de uso" : "Privacidade"}</DialogTitle><DialogDescription>{legal === "terms" ? `Guia digital independente destinado à consulta pessoal. O produto não inclui o jogo GTA 6 e não tem vínculo com a Rockstar Games. As prévias são ilustrativas. A oferta entrega os ${offer.endingCount} finais de GTA 6 em ${offer.guideCount} guias visuais, com pagamento único de ${formatPrice(offer.priceInCents)} e garantia de ${offer.guaranteeDays} dias. As condições de entrega e atendimento devem ser consultadas na confirmação da compra.` : "Esta página não solicita dados pessoais em formulários e não mantém cadastros de clientes. Ao seguir para uma plataforma de pagamento, consulte a política de privacidade dessa plataforma antes de informar seus dados."}</DialogDescription></DialogContent></Dialog>
  </div>;
}
