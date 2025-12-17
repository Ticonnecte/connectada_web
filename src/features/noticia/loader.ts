// // loader.ts
// import { LoaderFunctionArgs } from 'react-router-dom';
// import { actions } from '../../app/store/rootReducer';
// import { useAppDispatch } from '../../app/store/hooks';

// export async function dataLoader({ params }: LoaderFunctionArgs) {
//   const { id } = params; // Captura o parâmetro da rota
//   await useAppDispatch(actions.noticiaCategoria.get(id))
//   const dados = await response.json();

//   // Atualiza o estado do Redux com os dados recebidos
//   store.dispatch(setDados(dados));

//   return { dados };
// }
