// import { useDispatch } from 'react-redux';
// import { validationErrorsActions } from 'store/validationErrors/validationErrors.action';
// import { isValidCNPJ, isValidCPF } from 'util/functions';

// interface ValidationField {
//   propName: string | [string, string];
//   alias: string | [string, string];
//   rule?: string;
//   validateMsg?: string;
//   validateFunc?: (value: any) => boolean;
//   function?: (value: any) => boolean;
// }

// interface Entity {
//   [key: string]: any;
// }

// export const useValidateEntity = () => {
//   const dispatch = useDispatch();

//   const validateEntity = (
//     entity: Entity,
//     entityParent: string,
//     props: ValidationField[]
//   ): boolean => {
//     dispatch(validationErrorsActions.removeAllError());
//     let valid = true;
//     props.forEach((f) => {
//       if (f.rule) {
//         switch (f.rule) {
//           case 'required':
//             if (!entity[f.propName as string]) {
//               dispatch(validationErrorsActions.addError(entityParent, f.propName as string, f.validateMsg ?? `O campo '${f.alias}' é obrigatório`));
//               valid = false;
//             }
//             break;
//           case 'notUndefined':
//             if (entity[f.propName as string] === undefined) {
//               dispatch(validationErrorsActions.addError(entityParent, f.propName as string, f.validateMsg ?? `O campo '${f.alias}' está indefinido`));
//               valid = false;
//             }
//             break;
//           case 'greaterThanZero':
//             if (entity[f.propName as string] < 0) {
//               dispatch(validationErrorsActions.addError(entityParent, f.propName as string, f.validateMsg ?? `O campo '${f.alias}' não pode ser menor que zero`));
//               valid = false;
//             }
//             break;
//           case 'length':
//             if (!entity[f.propName as string]?.length) {
//               dispatch(validationErrorsActions.addError(entityParent, f.propName as string, f.validateMsg ?? `O campo '${f.alias}' está com tamanho inválido`));
//               valid = false;
//             }
//             break;
//           case 'validDate':
//             const date = entity[f.propName as string];
//             valid = date && !!Date.parse(date) && Date.parse(date) > 0;
//             if (!valid) {
//               dispatch(validationErrorsActions.addError(entityParent, f.propName as string, f.validateMsg ?? `O campo '${f.alias}' está com data inválida`));
//             }
//             break;
//           case 'dateBeforeDate':
//           case 'dateBeforeOrSameDate':
//           case 'dateAfterDate':
//           case 'dateAfterOrSameDate':
//             const date1 = entity[(f.propName as [string, string])[0]];
//             const date2 = entity[(f.propName as [string, string])[1]];
//             if (date1 && date2) {
//               let result = false;
//               switch (f.rule) {
//                 case 'dateBeforeDate':
//                   result = date1 < date2;
//                   break;
//                 case 'dateBeforeOrSameDate':
//                   result = date1 <= date2;
//                   break;
//                 case 'dateAfterDate':
//                   result = date1 > date2;
//                   break;
//                 case 'dateAfterOrSameDate':
//                   result = date1 >= date2;
//                   break;
//               }
//               if (!result) {
//                 valid = false;
//                 dispatch(validationErrorsActions.addError(entityParent, (f.propName as [string, string])[0], f.validateMsg ?? `A ${f.alias[0]} deve ser ${f.rule?.includes('OrSame') ? 'menor ou igual a' : f.rule?.includes('After') ? 'maior que' : 'menor que'} a ${f.alias[1]}`));
//               }
//             }
//             break;
//           case 'validEmail': {
//             const email = entity[f.propName as string];
//             if (email) {
//               const regex = /^(([^<>()[\].,;:\s@"]+(.[^<>()[\].,;:\s@"]+)*)|(".+"))@(([^<>()[\].,;:\s@"]+\.)+[^<>()[\].,;:\s@"]{2,})$/i;
//               const result = regex.exec(email);
//               if (!result) {
//                 valid = false;
//                 dispatch(validationErrorsActions.addError(entityParent, f.propName as string, f.validateMsg ?? `O campo '${f.alias}' está com email inválido`));
//               }
//             }
//             break;
//           }
//           case 'oneNotNull':
//             const oneNotNullGroup = entity[f.propName as string];
//             if (oneNotNullGroup) {
//               const isValid = oneNotNullGroup.some((el: any) => el > 0);
//               valid = isValid;
//               if (!isValid) {
//                 dispatch(validationErrorsActions.addError(entityParent, f.propName as string, f.validateMsg ?? `Ao menos um ${f.alias} deve ser maior que zero.`));
//               }
//             }
//             break;
//           case 'allNotNull':
//             const allNotNullGroup = entity[f.propName as string];
//             if (allNotNullGroup) {
//               const isValid = allNotNullGroup.every((el: any) => {
//                 const values = Object.values(el);
//                 const validArray = values.every((arrEl: any) => (arrEl !== null && arrEl !== 0 && arrEl !== ''));
//                 if (validArray) return true;
//                 return false;
//               });
//               valid = isValid;
//               if (!isValid) {
//                 dispatch(validationErrorsActions.addError(entityParent, f.propName as string, f.validateMsg ?? `${f.alias}: Revise o preenchimento.`));
//               }
//             }
//             break;
//           case 'validCPF': {
//             const cpf = entity[f.propName as string];
//             if (!isValidCPF(cpf)) {
//               valid = false;
//               dispatch(validationErrorsActions.addError(entityParent, f.propName as string, f.validateMsg ?? `O CPF está inválido`));
//             }
//             break;
//           }
//           case 'validCNPJ': {
//             const cnpj = entity[f.propName as string];
//             if (!isValidCNPJ(cnpj)) {
//               valid = false;
//               dispatch(validationErrorsActions.addError(entityParent, f.propName as string, f.validateMsg ?? `O CNPJ está inválido`));
//             }
//             break;
//           }
//           case 'function':
//             if (!f.function!(entity[f.propName as string])) {
//               dispatch(validationErrorsActions.addError(entityParent, f.propName as string, f.validateMsg ?? `O campo '${f.alias}' é obrigatório`));
//               valid = false;
//             }
//             break;
//           default:
//             break;
//         }
//       }
//       if (f.validateFunc && !f.validateFunc(entity[f.propName as string])) {
//         valid = false;
//         dispatch(validationErrorsActions.addError(entityParent, f.propName as string, f.validateMsg ?? `O campo '${f.alias}' está inválido`));
//       }
//     });
//     return valid;
//   };

//   return { validateEntity };
// };
