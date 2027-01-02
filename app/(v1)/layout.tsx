import { Casca, dados, tela } from "@/components/Casca";
import "./v1.css";

export const metadata = dados;
export const viewport = tela("#15100c");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Casca fontes={["bodoni", "montserrat"]}>{children}</Casca>;
}
