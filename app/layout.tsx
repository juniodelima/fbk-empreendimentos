import { Casca, dados, tela } from "@/components/Casca";
import "./base.css";
import "./estilo.css";

export const metadata = dados;
export const viewport = tela("#1c1612");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Casca fontes={["bodoni", "bodoni-italico", "montserrat-leve"]}>{children}</Casca>;
}
