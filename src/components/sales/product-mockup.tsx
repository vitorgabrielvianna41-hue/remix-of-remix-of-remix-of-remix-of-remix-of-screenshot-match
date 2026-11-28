import mockup from "@/assets/mockup-guias-visuais.png.asset.json";

export function ProductMockup({ small = false }: { small?: boolean }) {
  return (
    <div className={`product-mockup product-artwork ${small ? "product-mockup-small" : ""}`}>
      <img src={mockup.url} alt="Mockup dos 150 guias visuais de GTA 6 com o mapa de decisões no centro" width={1264} height={528} loading={small ? "lazy" : "eager"} decoding="async" />
    </div>
  );
}
