import { UserStatusEnum } from '../enum/userStatusEnum';
import { IPiLookupModel } from '../pi/search';
import { IPersonDto, PersonDto } from './personDto'; // Interface base já definida

export interface IUserDto extends IPersonDto {
  status: UserStatusEnum; // Enum para representar o status do usuário
  email: string; // Obrigatório
  rolesList: Array<IPiLookupModel<string>>; // Lista de perfis
  password: string; // Obrigatório
}

export class UserDto extends PersonDto implements IUserDto {
  status: UserStatusEnum = UserStatusEnum.Active; // Valor padrão (ajuste conforme necessário)
  email: string = ""; // Inicializado como string vazia
  rolesList: Array<IPiLookupModel<string>> = []; // Inicializado como array vazio
  password: string = ""; // Inicializado como string vazia

  constructor() {
    super(); // Chama o construtor da classe base (PersonDto)
  }
}
