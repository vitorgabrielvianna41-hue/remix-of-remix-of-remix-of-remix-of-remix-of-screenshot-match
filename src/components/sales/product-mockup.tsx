import { Check, Trophy } from "lucide-react";
import decisoes from "@/assets/decisoes-caminhos-finais.webp.asset.json";
import cover from "@/assets/vice-city-art.asset.json";

export function ProductMockup({ small = false }: { small?: boolean }) {
  const loading = small ? "lazy" : "eager";
  return (
    <div className={`product-mockup ${small ? "product-mockup-small" : ""}`} aria-label="Mockup dos 150 guias visuais de GTA 6" role="img">
      <div className="mockup-book">
        <img src={cover.url} alt="" loading={loading} decoding="async" />
        <span className="book-top">GUIA VISUAL INDEPENDENTE</span>
        <div className="book-title"><span className="book-gta">GTA<span>6</span></span><strong>150 GUIAS VISUAIS</strong><span className="book-edition">EDIÇÃO PLATINA &amp; 100%</span></div>
        <div className="book-footer"><Trophy size={14} /><span>MENOS VÍDEO.<br />MAIS JOGO.</span><span className="book-150">150</span></div>
      </div>
      <div className="mockup-browser">
        <div className="browser-chrome"><span className="browser-dots"><i /><i /><i /></span><span>SEU PRÓXIMO OBJETIVO, NO MAPA.</span><span>150 GUIAS</span></div>
        <div className="mockup-screen"><img src={decisoes.url} alt="" loading={loading} decoding="async" /></div>
      </div>
      <div className="mockup-phone">
        <span className="phone-notch" />
        <div className="phone-heading">GTA<span>VI</span><small>150 GUIAS VISUAIS</small></div>
        <div className="mockup-phone-screen"><img src={decisoes.url} alt="" loading={loading} decoding="async" /></div>
        <div className="phone-checklist"><strong>CHECKLIST DE JORNADA</strong><span><Check size={7} />Caminhos marcados</span><span><Check size={7} />Finais desbloqueados</span></div>
      </div>
      <div className="mockup-seal"><Trophy size={22} /><div><span>EDIÇÃO</span><strong>PLATINA<br />&amp; 100%</strong></div></div>
    </div>
  );
}
