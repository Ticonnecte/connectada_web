import { MultiTenancy } from "../pi/baseDto";
import { CategoriaNoticia } from "./categoriaDto";

export class Noticia extends MultiTenancy<string> {
  lead: string | null;
  conteudo: string | null;
  dhCriacao: string | null;
  dhUltimoUpdate: string | null;
  categorias: number[{ key: number }] | null;
  editor: string | null;
  autor: string | null;
  fotoCapa: string | null;
  extensaoCapa: string | null;
  enviarWhatsApp: boolean | null;
  ativa: boolean | null;

  constructor() {
    super();
    this.lead = null;
    this.conteudo = null;
    this.dhCriacao = null;
    this.dhUltimoUpdate = null;
    this.categorias = null;
    this.key = 0;
    this.fotoCapa = null;
    this.autor = null;
    this.editor = null;
    this.extensaoCapa = null;
    this.enviarWhatsApp = null;
  }
}
