import escolhas from "@/assets/escolhas-consequencias.png.asset.json";
import caminhos from "@/assets/caminhos-alternativos.png.asset.json";
import personagens from "@/assets/personagens-conexoes.png.asset.json";
import checklist from "@/assets/checklist-caminhos.png.asset.json";
import decisoes from "@/assets/decisoes-caminhos-finais.webp.asset.json";

export const mapSamples = [
  { title: "Escolhas e consequências", category: "ESCOLHAS", subtitle: "Decisões, consequências e caminhos em uma única vista.", url: escolhas.url, alt: "Guia visual de escolhas e consequências com decisões e caminhos em Leonida" },
  { title: "Caminhos alternativos", category: "CAMINHOS", subtitle: "Diferentes caminhos para acompanhar sua jornada.", url: caminhos.url, alt: "Mapa dos caminhos alternativos: vida criminosa, lado da lei, caminho livre e rumo da família" },
  { title: "Personagens e conexões narrativas", category: "PERSONAGENS", subtitle: "Relações e conexões que acompanham suas escolhas.", url: personagens.url, alt: "Guia visual de personagens e conexões narrativas com aliados, autoridades e rivais" },
  { title: "Checklist visual", category: "CHECKLIST", subtitle: "Acompanhe o progresso de cada caminho.", url: checklist.url, alt: "Checklist visual de acompanhamento dos caminhos com quatorze itens e estados de progresso" },
  { title: "Mapa de decisões: caminhos e finais", category: "DECISÕES E FINAIS", subtitle: "Cada decisão conectada aos caminhos e desfechos.", url: decisoes.url, alt: "Mapa de decisões, caminhos e finais com ramificações de escolhas e destinos" },
];

export function VisualMap({ variant = 0, compact = false }: { variant?: number; compact?: boolean }) {
  const sample = mapSamples[variant % mapSamples.length] ?? mapSamples[0];
  if (!sample) return null;
  return (
    <div className={`visual-map ${compact ? "visual-map-compact" : ""}`}>
      <div className="map-canvas"><img className="map-drawing" src={sample.url} alt={sample.alt} loading="eager" decoding="async" width={1365} height={768} /></div>
    </div>
  );
}
