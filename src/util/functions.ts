import { v4 as uuidv4 } from 'uuid';
import _ from 'lodash';
import { brazilianDateFormat, brazilianDateTimeFormat } from './date.ts';

export const addIdToFileName = (fileName: string): string => {
    let splited = fileName.split('.');
    let ext = splited[splited.length - 1];
    let newFileName = fileName.replace(ext, '').replace('.', '').replace(',', '');
    return `${newFileName}${uuidv4()}.${ext}`;
};

export const getOffsetAttachment = (tipoArquivamentoEnum: number): number => {
    switch (tipoArquivamentoEnum) {
        case 1:
            return 0;
        case 2:
            return 900000000;
        case 3:
            return 999900000;
        default:
            return 0;
    }
};

export const getExtension = (fileName: string): string | undefined => fileName?.split('.')?.pop();
export const getBase64Hash = (fileName: string): string | undefined => fileName?.split('base64,')?.pop();

export const getVal = (objectP: any, indexsP: string[]): any => {
    let indexs = _.cloneDeep(indexsP);
    let object = _.cloneDeep(objectP);
    if ((indexs?.length ?? 0) === 0) return '';
    if (object == null) return '';
    let key = indexs[0];
    let val = object[key];
    if (indexs.length === 1) return val;
    if (typeof (val) == 'object') {
        indexs.shift();
        return getVal(val, indexs);
    }
    return val;
};

const openBase64NewTab = (base64: string, typeContent: string, fileName: string): void => {
    const win = window.open("", "_blank", 'location=on');
    let html = '';
    html += '<html>';
    html += '<title>' + fileName + '</title>';
    html += '<body style="margin:0!important">';
    if (typeContent.indexOf('image/') >= 0) {
        html += '<img width="100%" height="auto" src="data:' + typeContent + ';base64,' + base64 + '" type="' + typeContent + '" />';
    }
    else {
        html += '<embed title=' + fileName + ' width="100%" height="100%" src="data:' + typeContent + ';base64,' + base64 + '" type="' + typeContent + '" />';
    }
    html += '</body>';
    html += '</html>';

    setTimeout(() => {
        if (win) {
            win.document.write(html);
        }
        else {
            //dispatch(notificationActions.showErro('O documento não pode ser aberto, provavelmente porque o POP-UP esteja bloqueado no seu browser.'))
        }
    }, 60);
};

const downloadAttachment = (base64: string, typeContent: string, fileName: string, cb?: () => void): void => {
    let a = window.document.createElement("a");
    a.href = `data:${typeContent};base64,${base64}`;
    a.download = fileName;
    a.click(); //Downloaded file
    setTimeout(() => {
        a.remove();
        if (cb) {
            cb();
        }
    }, 5000);
};

export const openContent = (data: any, typeContent: string, cb?: () => void): void => {
    if (data) {
        if (data?.fileSize >= 1.5 * 1024 * 1024 || (typeContent.indexOf('image') < 0 && data?.fileExtension !== 'pdf')) {
            // usei uma taxa de 40 MB/min...
            // data?.fileSize / 1024 / 1024 / 40 * 1000 * 60...
            downloadAttachment(data?.paginaBase64, typeContent, data?.fileName, cb);
        }
        else {
            openBase64NewTab(data?.paginaBase64, typeContent, data?.fileName);
        }
    }
};

export const getFormatedVal = (val: any, type: string, opt?: Intl.NumberFormatOptions): string => {
    if (val === undefined || val == null) return '';

    switch (type) {
        case 'date':
            return brazilianDateFormat(val);
        case 'dateTime':
            return brazilianDateTimeFormat(val);
        case 'currency':
            return formatCurrency(val);
        case 'decimal':
            return val.toLocaleString("pt-BR", opt);
        default:
            return val;
    }
};

export const download = (base64: string, fileName: string): void => {
    const linkSource = base64;
    const downloadLink = document.createElement("a");

    downloadLink.href = linkSource;
    downloadLink.download = fileName;
    downloadLink.click();
};

export const pontuarCPFCNPJ = (string: string): string => {
    if (!string) return '';

    string = removeCPFFormat(string);
    string = removeCNPJformat(string);

    if (string.length === 11) {
        string = string + "00000000000";
        let result = string.substr(0, 3) + '.' + string.substr(3, 3) + '.' + string.substr(6, 3) + '-' + string.substr(9, 2);
        return result;
    }
    if (string.length === 14) {
        string = string + "00000000000000";
        let result = string.substr(0, 2) + '.' + string.substr(2, 3) + '.' + string.substr(5, 3) + '/' + string.substr(8, 4) + '-' + string.substr(15, 2);
        return result;
    }

    return string;
};

export const removeCPFFormat = (cpf: string): string => {
    if (!cpf) return '';
    let str = cpf + '00000000000000';
    return str.replace(/\./g, '').replace(/-/g, '').substr(0, 11);
};

export const removeCNPJformat = (cnpj: string): string => {
    if (!cnpj) return '';
    let str = cnpj + '';
    return str.replace(/\./g, '').replace(/-/g, '').replace(/\//g, '');
};

export const formatCurrency = (val: number): string => {
    if (!val) val = 0;
    let newvalue = (+val).toLocaleString('pt-br', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 });
    return newvalue;
};

export const formatDecimal = (val: number, fraction: number = 4): string => {
    if (!val) val = 0;
    let newvalue = (+val).toLocaleString('pt-br', { currency: 'BRL', minimumFractionDigits: fraction });
    return newvalue;
};

export const noMore = (count: number, pageSize: number = 10): boolean => {
    return (!count || (count > 0 && count < pageSize));
};

export const isValidCPF = (number: string): boolean => {
    let sum: number;
    let rest: number;
    sum = 0;
    if (
        !number ||
        number.length !== 11 ||
        number === "00000000000" ||
        number === "11111111111" ||
        number === "22222222222" ||
        number === "33333333333" ||
        number === "44444444444" ||
        number === "55555555555" ||
        number === "66666666666" ||
        number === "77777777777" ||
        number === "88888888888" ||
        number === "99999999999"
    ) {
        return false;
    }

    for (let i = 1; i <= 9; i++) sum = sum + parseInt(number.substring(i - 1, i)) * (11 - i);
    rest = (sum * 10) % 11;

    if ((rest === 10) || (rest === 11)) rest = 0;
    if (rest !== parseInt(number.substring(9, 10))) return false;

    sum = 0;
    for (let i = 1; i <= 10; i++) sum = sum + parseInt(number.substring(i - 1, i)) * (12 - i);
    rest = (sum * 10) % 11;

    if ((rest === 10) || (rest === 11)) rest = 0;
    if (rest !== parseInt(number.substring(10, 11))) return false;
    return true;
};

export const isValidCNPJ = (value: string | number | any[]): boolean => {
  if (!value) return false;

  // Aceita receber o valor como string, número ou array com todos os dígitos
  const validTypes =
    typeof value === 'string' || Number.isInteger(value) || Array.isArray(value);

  // Elimina valor em formato inválido
  if (!validTypes) return false;

  // Guarda um array com todos os dígitos do valor
  const match = value.toString().match(/\d/g);
  const numbers = Array.isArray(match) ? match.map(Number) : [];

  // Valida a quantidade de dígitos
  if (numbers.length !== 14) return false;

  // Elimina inválidos com todos os dígitos iguais
  const items = [...new Set(numbers)];
  if (items.length === 1) return false;

  // Cálculo validador
  const calc = (x: number) => {
    const slice = numbers.slice(0, x);
    let factor = x - 7;
    let sum = 0;

    for (let i = x; i >= 1; i--) {
      const n = slice[x - i];
      sum += n * factor--;
      if (factor < 2) factor = 9;
    }

    const result = 11 - (sum % 11);

    return result > 9 ? 0 : result;
  };

  // Separa os 2 últimos dígitos de verificadores
  const digits = numbers.slice(12);

  // Valida 1o. dígito verificador
  const digit0 = calc(12);
  if (digit0 !== digits[0]) return false;

  // Valida 2o. dígito verificador
  const digit1 = calc(13);
  return digit1 === digits[1];
};

export const addEllipsis = (text: string, length: number = 50): string => {
  if (!text) return '';
  if (text.length < length) return text;
  return `${text.substr(0, length)}...`;
};

export const valueOrUndefined = <T>(value: T): T | undefined => {
  return value ? value : undefined;
};

export const valueOrNull = <T>(value: T): T | null => {
  return value ? value : null;
};

export const camelCaseToSpace = (value: string): string => {
  const text = value + '';
  const result = text.replace(/([A-Z])/g, ' $1');
  return result.charAt(0).toUpperCase() + result.slice(1);
};

export const convertNumberPropToNumber = (numberProp: string): number => {
  if (!numberProp) return 0;
  numberProp = numberProp.replace('F', '').replace('V', '');
  return Number(numberProp);
};

export const findPartialMatch = (comparisonArray: string[], value: string): boolean => {
  return comparisonArray.some(curr => {
    if (typeof curr !== 'string') {
      return value === String(curr);
    }
    return curr.toUpperCase().includes(value.toUpperCase());
  });
};

export const capitalize = (inputString: string): string => {
  return inputString
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

export const mapPiLookupToSelect = (inputList: { value: string; text: string }[]): { id: string; description: string; name: string }[] => {
  return inputList.map(({ value, text }) => ({
    id: value,
    description: capitalize(text),
    name: text,
  }));
};
