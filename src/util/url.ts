export const serializeParams = (params: Record<string, any>): string => {
  let result = '';
  Object.getOwnPropertyNames(params).forEach((key) => {
      if (result !== '') {
          result += `&${key}=${params[key]}`;
      } else {
          result = `?${key}=${params[key]}`;
      }
  });
  return result;
};

export const serializeValuesParams = (params: Record<string, any>): string => {
  let result = '';
  Object.getOwnPropertyNames(params).forEach((key) => {
      if (result !== '') {
          result += `&${params[key]}`;
      } else {
          result = `${params[key]}`;
      }
  });
  return result;
};