// import _ from "lodash";
// import { useDispatch } from "react-redux";
// import { notificationActions } from "store/notification/notification.action";
// import { validationErrorsActions } from "store/validationErrors/validationErrors.action";

// interface ValidationFunctions {
//   [key: string]: {
//     func: (value: any) => boolean;
//     message: (alias: string) => string;
//   };
// }

// interface ValidationCodes {
//   required: string;
//   allNotNull: string;
//   uniqueValuesList: string;
// }

// interface FormValues {
//   [key: string]: any;
// }

// interface ValidationRule {
//   propName: string;
//   alias: string;
//   rule: string;
// }

// export const useFormValidation = () => {
//   const dispatch = useDispatch();
  
//   const validationFunctions: ValidationFunctions = {
//     "required": {
//       func: (value) => (!_.isNil(value)),
//       message: (alias) => `${alias}: O campo é obrigatório.`,
//     },
//     "allNotNull": {
//       func: (value) => {
//         const isValid = value.every((el: any) => {
//           const values = Object.values(el);
//           const validArray = values.every((arrEl: any) => (arrEl !== null && arrEl !== 0 && arrEl !== ""));
//           return validArray;
//         });
//         return isValid;
//       },
//       message: (alias) => `${alias}: Revise o preenchimento.`
//     },
//     "uniqueValuesList": {
//       func: (value) => {
//         return new Set(value).size === value.length;
//       },
//       message: (alias) => `${alias}: Não pode conter valores repetidos.`
//     },
//   };

//   const validationCodes: ValidationCodes = {
//     required: "required",
//     allNotNull: "allNotNull",
//     uniqueValuesList: "uniqueValuesList",
//   };

//   const validateForm = (
//     formValues: FormValues,
//     pageCode: string,
//     validationRules: ValidationRule[]
//   ): boolean => {
//     dispatch(validationErrorsActions.removeAllError());

//     let allValid = true;
//     try {
//       validationRules.forEach(({ propName, alias, rule }) => {
//         const { func, message } = validationFunctions[rule];
//         const value = formValues[propName];
//         const isValid = func(value);
//         if (!isValid) {
//           allValid = false;
//           dispatch(validationErrorsActions.addError(pageCode, propName, message(alias)));
//         }
//       });
//       return allValid;
//     } catch (error) {
//       dispatch(notificationActions.showErro(error.message));
//       return false;
//     }
//   };

//   return { 
//     validateForm, 
//     validationCodes,
//   };
// };
