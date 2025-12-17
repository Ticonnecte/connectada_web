import { Routes, Route, useNavigate } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
import Home from "../../features/home/Home.js";
import Login from "../../features/auth/Login.js";
import { useEffect } from "react";
import RequireAuth from "../router/requireAuthRoutes.js";
import NoticiaCategoriaList from "../../features/noticia/categoria/NoticiaCategoriaList.js";
import NoticiaCategoria from "../../features/noticia/categoria/NoticiaCategoria.js";
import { NoticiaList } from "../../features/noticia/noticia/NoticiaList.js";
import Noticia from "../../features/noticia/noticia/Noticia.js";
import Banner from "../../features/banner/banner.js";
import { BannerList } from "../../features/banner/bannerList.js";
import VagaList from "../../features/emprego/vagaList.js";
import { Config } from "../../features/config/index.js";
import CVList from "../../features/emprego/cvList.js";
import SecretariaList from "../../features/organograma/secretaria/secretariaList.js";
import { DialogoList } from "../../features/relacionamento/dialogo/dialogoList.js";
import { NotificacaoList } from "../../features/notificacao/notificacaoList.js";
import { Notificacao } from "../../features/notificacao/notificacao.js";
import { EnqueteList } from "../../features/comunicacao/enquete/enqueteList.js";
import { Enquete } from "../../features/comunicacao/enquete/enquete.js";
import { PesquisaList } from "../../features/comunicacao/pesquisa/pesquisaList.js";
import { Pesquisa } from "../../features/comunicacao/pesquisa/pesquisa.js";
import { Secretaria } from "../../features/organograma/secretaria/secretaria.js";
import { PreConfigList } from "../../features/relacionamento/preconfig/preconfigList.js";
import { PreConfig } from "../../features/relacionamento/preconfig/preconfig.js";
import { TipoComercioList } from "../../features/comercio/tipoComercios/tipoComercioList.js";
import { TipoComercio } from "../../features/comercio/tipoComercios/tipoComercio.js";
import { PrefeituraList } from "../../features/organograma/prefeitura/prefeituraList.js";
import { AgendaCultural } from "../../features/comunicacao/agendaCultural/agenda.js";
import { AgendaCulturalList } from "../../features/comunicacao/agendaCultural/agendaList.js";
import { RedesSociais } from "../../features/informacoes/redesSociais/redesSociais.js";
import { Funcionario } from "../../features/funcionario/funcionario/funcionario.js";
import { FuncionarioList } from "../../features/funcionario/funcionario/funcionarioList.js";
import { AdminList } from "../../features/funcionario/admin/adminList.js";
import { Admin } from "../../features/funcionario/admin/admin.js";
import Prefeitura from "../../features/organograma/prefeitura/prefeitura.js";
import { CategoriaInfoList } from "../../features/info/categoria/categoriaList.js";
import { CategoriaInfoForm } from "../../features/info/categoria/categoriaInfo.js";
import { InfoList } from "../../features/info/info/infoList.js";
import { InformacoesForm } from "../../features/info/info/infoForm.js";
import { ComercioList } from "../../features/comercio/comercios/comercioList.js";
import { UbsList } from "../../features/ubs/ubsList.js";
import { UbsForm } from "../../features/ubs/ubs.js";

export default function Root() {
  const useSelector = useAppSelector;
  const isAuthenticated = useSelector((state: any) => state.auth.logged);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated]);

  //localStorage.setItem('token', 'qNGSumLLc1_CFqzMQlFW33JtdSrJLeTnI4bP4a09QcWfpPjdCFAw5Ktgmq-vODbn3NYrkt0wwqzKv_qww36bvhjXLa6ov8WVRk9k16duhYjVDrpZNE7pVaojFc-odHiGqNDAUvVWoO52Hj0GWGG7sZTzq7vnZ8uEtbDuY2lz0kdhvQSG9AU70ihyHFq636vc7ZIv-FH-rPPq_5loqbarrvqMQfNRcfPpfEzhGrWukD9iIO4tQROGSTsnQTO8HqaY9DTSSu8AKZ6JvbGwa47XnJYigSloaD7UrODQtHkSqJCe-fEwbCMPqcYIFseeXiaJkLzYqMjTOg9GxQqCyUFhgbPwh4q2opj8h_Xv-sCYw_8twpqrXH_97eExmC6peI542fNs7W8GSWyPP3ULlUKpuOnHYQw_hFmVZBQt3ZC2-SMrZxJ0pYl_Bz-8MbZP4ul69dsjAjgeHMUMB56OJzuOEmnhsqQI7DLgUBmGQOm7sA9AgNIOqQfWnO255zhLj8GFGj00QinvfmNzV5Z481yw5Jpof0fXhFj0yRIml4NE7Hc')

  return (
    // <BrowserRouter>
    <Routes>
      {/* Rotas públicas */}
      <Route path="/login" element={<Login />} />
      {/* <Route path="/init/:tenant" element={<Init />} /> */}
      {/* <Route path="/denylogin" element={<DenyLogin />} /> */}

      {/* Rotas protegidas */}
      <Route element={<RequireAuth isAuthenticated={isAuthenticated} />}>
        <Route index path="/" element={<Home />} />

        <Route path="/noticia/categoria" element={<NoticiaCategoriaList />} />
        <Route
          path="/noticia/categoria/edit/:id"
          element={<NoticiaCategoria />}
        />
        <Route path="/noticia" element={<NoticiaList />} />
        <Route path="/noticia/edit/:id" element={<Noticia />} />

        <Route path="/notificacao" element={<NotificacaoList />} />
        <Route path="/notificacao/edit/:id" element={<Notificacao />} />

        <Route path="/comunicacao/enquete" element={<EnqueteList />} />
        <Route path="/comunicacao/enquete/edit/:id" element={<Enquete />} />

        <Route path="/comunicacao/pesquisa" element={<PesquisaList />} />
        <Route path="/comunicacao/pesquisa/edit/:id" element={<Pesquisa />} />

        <Route path="/comunicacao/agenda" element={<AgendaCulturalList />} />
        <Route
          path="/comunicacao/agenda/edit/:id"
          element={<AgendaCultural />}
        />

        <Route path="/info/redesSociais" element={<RedesSociais />} />
        <Route path="/info/categorias" element={<CategoriaInfoList />} />
        <Route
          path="/info/categorias/edit/:id"
          element={<CategoriaInfoForm />}
        />

        <Route path="/info" element={<InfoList />} />
        <Route path="/info/edit/:id" element={<InformacoesForm />} />

        <Route path="/organograma/secretaria" element={<SecretariaList />} />
        <Route
          path="/organograma/secretaria/edit/:id"
          element={<Secretaria />}
        />
        <Route path="/organograma/prefeitura" element={<PrefeituraList />} />
        <Route
          path="/organograma/prefeitura/edit/:id"
          element={<Prefeitura />}
        />

        <Route path="/comercio" element={<ComercioList />} />
        <Route path="/tipoComercio" element={<TipoComercioList />} />
        <Route path="/tipoComercio/edit/:id" element={<TipoComercio />} />

        <Route path="/funcionario/edit/:id" element={<Funcionario />} />
        <Route path="/funcionario" element={<FuncionarioList />} />

        <Route path="/admin/edit/:id" element={<Admin />} />
        <Route path="/admin" element={<AdminList />} />

        <Route path="/banner" element={<BannerList />} />
        <Route path="/banner/edit/:id" element={<Banner />} />
        <Route path="/emprego/vaga" element={<VagaList />} />
        <Route path="/emprego/cv" element={<CVList />} />

        <Route path="/dialogo" element={<DialogoList />} />
        <Route path="/dialogo/preconfig" element={<PreConfigList />} />
        <Route path="/dialogo/preconfig/:id" element={<PreConfig />} />
        <Route path="/config" element={<Config />} />

        <Route path="/ubs" element={<UbsList />} />
        <Route path="/ubs/edit/:id" element={<UbsForm />} />
      </Route>

      {/* Layout principal com rotas aninhadas */}
      {/* <Route element={isAuthenticated ? <MainLayout /> : <Navigate to="/login" />}>
        </Route> */}
    </Routes>
    // </BrowserRouter>
  );
}
