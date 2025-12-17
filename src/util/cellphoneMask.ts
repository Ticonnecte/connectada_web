export const applyTelMask = (value: string) => {
  const digits = value.replace(/\D/g, "").substring(0, 13); // Máximo de 13 dígitos (ex: 55 + 2 + 9)

  if (!digits) return "";

  // Começa com o DDI +55
  let result = "+";

  // Aplica a máscara passo a passo
  if (digits.length <= 2) {
    result += digits; // Apenas DDI
  } else if (digits.length <= 4) {
    result += digits.slice(0, 2) + " (" + digits.slice(2);
  } else if (digits.length <= 9) {
    result +=
      digits.slice(0, 2) + " (" + digits.slice(2, 4) + ") " + digits.slice(4);
  } else {
    result +=
      digits.slice(0, 2) +
      " (" +
      digits.slice(2, 4) +
      ") " +
      digits.slice(4, 9) +
      "-" +
      digits.slice(9, 13);
  }

  return result;
};
