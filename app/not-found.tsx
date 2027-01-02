import { Rodape } from "@/components/Rodape";
import { Topo } from "@/components/Topo";
import { Voltar } from "@/components/Voltar";

export default function NaoEncontrada() {
  return (
    <>
      <Topo />
      <main className="pagina"><div className="pagina-topo perdida"><h1>Esta página <em>não existe.</em></h1><p>O endereço pode ter mudado.</p><Voltar /></div></main>
      <Rodape />
    </>
  );
}
