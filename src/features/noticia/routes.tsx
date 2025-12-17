// // App.js
// import { lazy, Suspense } from 'react';
// //import { NoticiaCategoria } from './NoticiaCategoria';
// import { IRouteNode } from '../../app/types/route'
// import Noticia  from './Noticia';
// import { NoticiaList } from './NoticiaList';
// import NoticiaCategoriaList from './NoticiaCategoriaList';
// import { BannerList } from './bannerList';
// import Banner from './banner';
// //import Fallback from '../../components/fallback/styled'

// const NoticiaCategoria = lazy(() => import('./NoticiaCategoriaList'));

// export const noticiaRoutes : IRouteNode[] = [
//   {
//     code: "noticia",
//     subCode: "noticiaCatList",
//     title: "Lista Categ. de Notícia",
//     isMenu: true,
//     //loader: dataLoader,
//     route: {
//       path: '/noticia/categoria', // Define o parâmetro na rota
//       element: (
//         <Suspense >
//           <NoticiaCategoriaList />
//         </Suspense>
//       ),
//       //loader: dataLoader,
//     }
//   },
//   {
//     code: "noticia",
//     subCode: "noticiaEdit",
//     title: "Edição Categ. de Notícia",
//     isMenu: false,
//     route: {
//       path: '/noticia/categoria/edit/:id', // Define o parâmetro na rota
//       element: (
//         <Suspense >
//           <NoticiaCategoria />
//         </Suspense>
//       ),
//       //loader: dataLoader,
//     }
//   },
//   {
//     code: "noticia",
//     subCode: "noticiaList",
//     title: "Listagem Notícias",
//     isMenu: true,
//     route: {
//       path: '/noticia', // Define o parâmetro na rota
//       element: (
//         <Suspense >
//           <NoticiaList />
//         </Suspense>
//       ),
//       //loader: dataLoader,
//     }
//   },
//   {
//     code: "noticia",
//     subCode: "noticiaEdit",
//     title: "Edição de Notícia",
//     isMenu: false,
//     route: {
//       path: '/noticia/edit/:id', // Define o parâmetro na rota
//       element: (
//         <Suspense >
//           <Noticia />
//         </Suspense>
//       ),
//       //loader: dataLoader,
//     }
//   },
 
// ] 

// export const bannerRoutes : IRouteNode[] = [

//   {
//     code: "Banner",
//     subCode: "bannerList",
//     title: "Listagem de Banners",
//     isMenu: true,
//     route: {
//       path: '/banner', // Define o parâmetro na rota
//       element: (
//         <Suspense >
//           <BannerList />
//         </Suspense>
//       ),
//       //loader: dataLoader,
//     }
//   },{
//     code: "Banner",
//     subCode: "bannerEdit",
//     title: "Edição do banner",
//     isMenu: false,
//     route: {
//       path: '/noticia/banner/edit/:id', // Define o parâmetro na rota
//       element: (
//         <Suspense >
//           <Banner />
//         </Suspense>
//       ),
//       //loader: dataLoader,
//     }
//   },

// ]