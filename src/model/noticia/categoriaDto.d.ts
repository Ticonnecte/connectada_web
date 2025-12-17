import { MultiTenancy } from "../pi/baseDto";

export class CategoriaNoticia extends MultiTenancy<number> {
  nome?: string | null;
  cor?: string | null;
  corNome?: string | null;
  descricao?: string | null;

  constructor() {
    super();
    this.key = 0;
    this.nome = null;
    this.cor = null;
    this.descricao = null;
  }
}
