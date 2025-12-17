import styles from "./table.module.css";
import { TableModal } from "./tableModal/tableModal";

export function Table() {
  const data = [
    {
      id: "1",
      driver: "Ricardo Ribeiro",
      address: "R. Padre Carapuceiro, 777",
      duration: "12hrs - 14hrs",
    },
    {
      id: "2",
      driver: "Carlos Alberto",
      address: "R. Padre Carapuceiro, 777",
      duration: "2 Dias",
    },
    {
      id: "3",
      driver: "João Pedro",
      address: "R. Padre Carapuceiro, 777",
      duration: "4 Dias",
    },
    {
      id: "4",
      driver: "Laís araújo",
      address: "R. Padre Carapuceiro, 777",
      duration: "12hrs - 14hrs",
    },
    {
      id: "5",
      driver: "Maria Eduarda",
      address: "R. Padre Carapuceiro, 777",
      duration: "2 Dias",
    },
  ];

  return (
    <div className={styles.container}>
      <table>
        <thead>
          <tr>
            <th>Motorista</th>
            <th>Endereço</th>
            <th>Duração</th>
            <th> </th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.driver}</td>
              <td>{item.address}</td>
              <td>{item.duration}</td>
              <td>
                <TableModal />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
