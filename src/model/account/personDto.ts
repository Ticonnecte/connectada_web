import { BaseDto, IBaseDto } from "../pi/baseDto";

export interface IPersonDto extends IBaseDto<number> {
  firstName: string;
  lastName: string;
  rg: string;
  issuingAuthority: string;
  cpf: string;
}

export class PersonDto extends BaseDto<number> implements IPersonDto {
  firstName: string = ""; // Inicializado com uma string vazia
  lastName: string = ""; // Inicializado com uma string vazia
  private _rg: string = ""; // Propriedade privada
  private _cpf: string = ""; // Propriedade privada
  issuingAuthority: string = ""; // Inicializado com uma string vazia

  get rg(): string {
    return this._rg;
  }

  set rg(value: string) {
    let vRg = "";
    if (!isNaN(Number(value))) { // Verifica se é um número válido
      vRg = value;
    } else if (value) { // Remove caracteres não numéricos
      vRg = value.split("").filter(c => /\d/.test(c)).join("");
    }
    this._rg = vRg;
  }

  get cpf(): string {
    return this._cpf;
  }

  set cpf(value: string) {
    let vCpf = "";
    if (!isNaN(Number(value)) && value.length === 11) { // Verifica se é um CPF válido com 11 dígitos
      vCpf = value;
    } else if (value) { // Remove caracteres não numéricos
      vCpf = value.split("").filter(c => /\d/.test(c)).join("");
    }
    this._cpf = vCpf;
  }
}
