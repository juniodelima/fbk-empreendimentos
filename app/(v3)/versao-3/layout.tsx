import { Casca, dadosProva, tela } from "@/components/Casca";
import "../../estilos/comum.css";
import "./v3.css";

export const metadata = dadosProva;
export const viewport = tela("#d6cbbd");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Casca fontes={["bodoni", "montserrat"]}>{children}</Casca>;
}
