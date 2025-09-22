import { FC } from 'react';

export type Chamado = {
  id: number;
  titulo: string;
  descricao: string;
  status: 'Aberto' | 'Em Andamento' | 'Fechado';
  dataCriacao: string;
};

// Tipagem para as propriedades que o componente ChamadosTable espera receber.
type ChamadosTableProps = {
  chamados: Chamado[];
  // Funções para editar e deletar serão adicionadas no futuro
  // onEdit: (id: number) => void;
  // onDelete: (id: number) => void;
};

const ChamadosTable: FC<ChamadosTableProps> = ({ chamados }) => {
  return (
    <table className="chamados-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Título</th>
          <th>Status</th>
          <th>Data de Criação</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {chamados.length === 0 ? (
          <tr>
            <td colSpan={5}>Nenhum chamado encontrado.</td>
          </tr>
        ) : (
          //  .map() para transformar cada objeto 'chamado' do array em uma linha de tabela (<tr>)
          chamados.map((chamado) => (
            <tr key={chamado.id}>
              <td>{chamado.id}</td>
              <td>{chamado.titulo}</td>
              <td>
                <span className={`status status-${chamado.status.toLowerCase().replace(' ', '-')}`}>
                  {chamado.status}
                </span>
              </td>
              <td>{new Date(chamado.dataCriacao).toLocaleDateString()}</td>
              <td>
                <button className="action-button edit-button">Editar</button>
                <button className="action-button delete-button">Excluir</button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default ChamadosTable;