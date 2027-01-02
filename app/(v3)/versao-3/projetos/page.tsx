import { dadosProjetos, PaginaProjetos } from "@/components/PaginaProjetos";

export const metadata = { ...dadosProjetos, robots: { index: false, follow: true } };
export default function Projetos() {
  return <PaginaProjetos v={3} />;
}
