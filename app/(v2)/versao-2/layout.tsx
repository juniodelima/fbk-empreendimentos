import { Casca, dadosProva, tela } from "@/components/Casca";
import "../../estilos/comum.css";
import "./v2.css";

export const metadata = dadosProva;
export const viewport = tela("#1c1612");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Casca fontes={["bodoni", "bodoni-italico", "montserrat-leve"]}>{children}</Casca>;
}
