import decisoes from "@/assets/decisoes-caminhos-finais.webp.asset.json";

export function ProductMockup({ small = false }: { small?: boolean }) {
  return (
    <div className={`product-mockup product-artwork ${small ? "product-mockup-small" : ""}`}>
      <img src={decisoes.url} alt="Mapa de decisões — caminhos e finais de GTA 6" width={1365} height={768} loading={small ? "lazy" : "eager"} decoding="async" />
    </div>
  );
}