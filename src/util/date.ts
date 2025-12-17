export const defaultDateFormat = (value: string): string => {
    if (!!value && !!Date.parse(value) && Date.parse(value) > 0) {
        let dtMili = Date.parse(value);
        let dt = new Date(dtMili);
        return dt.toISOString().substring(0, 10);
    } else {
        return '';
    }
}

export const addDays = (value: string, days: number): Date | string => {
    if (!!value && !!Date.parse(value) && Date.parse(value) > 0) {
        let dtMili = Date.parse(value);
        return new Date(dtMili + days * 24 * 60 * 60 * 1000);
    } else {
        return '';
    }
}

export const brazilianDateFormat = (value: string): string => {
    return localeDateFormat(value, 'pt-BR');
}

export const localeDateFormat = (value: string, culture: string): string => {
    if (!!value && !!Date.parse(value) && Date.parse(value) > 0) {
        let dtMili = Date.parse(value);
        let dt = new Date(dtMili);
        return dt.toLocaleDateString(culture);
    } else {
        return '';
    }
}

export const brazilianDateTimeFormat = (value: string, includeSecond: boolean = true): string => {
    const result = localeDateTimeFormat(value, 'pt-BR')
    if (includeSecond) {
        return result;
    } else {
        const [date, time] = result.split(' ');
        const [hours, minutes] = time.split(':');
        return `${date} ${hours}:${minutes}`;
    }
}

export const localeDateTimeFormat = (value: string, culture: string): string => {
    if (!!value && !!Date.parse(value) && Date.parse(value) > 0) {
        let dtMili = Date.parse(value);
        let dt = new Date(dtMili);
        return dt.toLocaleDateString(culture) + ' ' + dt.toLocaleTimeString(culture);
    } else {
        return '';
    }
}

export const localeTimeFormat = (value: string, culture: string): string => {
    if (!!value && !!Date.parse(value) && Date.parse(value) > 0) {
        let dtMili = Date.parse(value);
        let dt = new Date(dtMili);
        return dt.toLocaleTimeString(culture);
    } else {
        return '';
    }
}

export const validDate = (date: string): boolean => {
    const regex = /^(19|20)\d\d([-/.])(0[1-9]|1[012])\2(0[1-9]|[12][0-9]|3[01])$/gm;
    let result = regex.exec(date);
    return !!result;
}

/**
 * Recebe uma string representando uma data,
 * e o separador da string.
 * Retorna um inteiro no formato AAAAMM
 * -------
 * @example
 * @argument "2024-01"
 * @argument "-"
 * @returns -> 202401
 * -------
 * @param {string} dateStr 
 * @param {string} separator 
 * @returns {number} dateInt
 */
export const monthDateToInt = (dateStr: string, separator: string): number => {
    const [year, month] = dateStr.split(separator);
    const parsedYear = Number(year) * 100;
    const parsedMonth = Number(month);

    return parsedYear + parsedMonth;
}

export const monthIntToDate = (dateInt: number): [string, string, string] => {
    const stringDate = String(dateInt);
    const year = stringDate.substring(0, 4);
    const month = stringDate.substring(4);
    const formatedStringDate = `${year}-${month}`;
    return [formatedStringDate, year, month];
}

/**
 * Recebe duas strings que representam datas,
 * e retorna uma lista de inteiros que representam
 * os meses (AAAAMM) contidos naquele intervalo.
 * -------
 * @example
 * @argument "2023-11"
 * @argument "2024-02"
 * @returns -> [202311, 202312, 202401, 202402]
 * -------
 * @param {string} initialDate 
 * @param {string} finalDate 
 * @returns {Array} competenciaList
 */
export const getCompetenciaList = (initialDate: string, finalDate: string): number[] => {
    const currentDate = new Date(initialDate);
    const endDate = new Date(finalDate);

    const competenciaList: number[] = [];
    while (currentDate <= endDate) {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth() + 1;

        competenciaList.push(year * 100 + month);

        currentDate.setMonth(month);
    }

    return competenciaList;
};

/**
 * Recebe duas datas e o separador da string,
 * Retorna os números referentes aos anos e meses
 * inicial e final do intervalo informado.
 * -------
 * @example
 * @argument "2023-09"
 * @argument "2024-08"
 * @argument "-"
 * @returns -> [2023, 9, 2024, 8]
 * -------
 * @param {string} initialDate 
 * @param {string} finalDate 
 * @param {string} separator 
 * @returns {Array} range
 */
export const getMonthRange = (initialDate: string, finalDate: string, separator: string): [number, number, number, number] => {
    const [initialYear, initialMonth] = initialDate.split(separator);
    const [finalYear, finalMonth] = finalDate.split(separator);
    
    return [
        Number(initialYear),
        Number(initialMonth),
        Number(finalYear),
        Number(finalMonth),
    ];
};

/**
 * Recebe um inteiro representando o dia no formato AAAAMMDD
 * e retorna uma string no formato data.
 * -----------
 * @example
 * @argument 20231231
 * @returns -> 31/12/2024
 * -----------
 * @param {number} dayInt dia no formato AAAAMMDD
 * @returns {string} date string
 */
export const dayIntToDate = (dayInt: number): string => {
    const stringDate = String(dayInt);
    const year = stringDate.substring(0, 4);
    const month = stringDate.substring(4, 6);
    const day = stringDate.substring(6);
    return `${day}/${month}/${year}`;
}

/**
 * Recebe uma string do tipo timestamp
 * e retorna uma string no formato "Hora:minuto" (HH:mm)
 * ----------
 * "02:00:00.0099712"
 * retorna: "02:00"
 * ----------
 * @param {string} timestamp 
 * @returns hourString.
 */
export const convertToTimeHour = (timestamp: string): string => {
    const [hours, minutes] = timestamp.split(":");
    const hourString = `${hours}:${minutes}`;
    return hourString;
};

export const dataHoraIntToStr = (dateInt: number): string => {
    const stringValue = String(dateInt);
    const year = stringValue.substring(0, 4);
    const month = stringValue.substring(4, 6);
    const day = stringValue.substring(6, 8);
    const hour = stringValue.substring(8);
    return `${day}/${month}/${year} - ${hour}:00`;
};

export const competeciaToMonthInput = (dateStr: string): string => {
    const [month, year] = dateStr.split("/");
    return `${year}-${month}`;
}

export const monthInputToCompetencia = (dateStr: string): string => {
    const [year, month] = dateStr.split("-");
    return `${month}/${year}`;
}

export const datepickerToDateStr = (dateObj: Date): string => {
    const dateStr = dateObj.toISOString();
    const [year, month, day] = (dateStr.substring(0, 10)).split("-");
    return `${day}/${month}/${year}`;
}
