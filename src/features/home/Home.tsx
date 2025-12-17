import { Main, Container, ContainerImg } from "./styled";
// import { P } from 'views/register/schedule/planningStyle';
import LocalStorageService from "../../services/app/localStorageService";

const Home = () => {
  // const classes = useStyles();

  // const tenant = LocalStorageService.getItem("tenant");
  return (
    <Main>
      <Container>
        <ContainerImg>
          {/* <img
            height="200px"
            src={`/assets/images/logoCIMAR.ico`}
            alt="CIMAR Logo"
          /> */}

          <img
            width={550}
            src={`/tenants/${LocalStorageService.getItem(
              "tenantName"
            )}/images/logoHorizontal.png`}
            alt=""
          />
        </ContainerImg>
      </Container>
      {/* <ContainerText>
        <Text style={{ fontSize: '1.3rem' }}>
                <P>PÁGINA EM DESENVOLVIMENTO</P>
            </Text>
            <Text>
                <P>Bem-vindo! Estamos trabalhando bastante para trazer à você a melhor experiência possível. Por enquanto, estamos em desenvolvimento, mas fique à vontade para navegar e conhecer um pouco mais a aplicação.</P>
            </Text>
      </ContainerText> */}
    </Main>
  );
};

export default Home;
