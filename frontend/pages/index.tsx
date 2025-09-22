
import { useState, useEffect, FC } from 'react';
import Layout from '../components/Layout';
import ChamadosTable, { Chamado } from '../components/ChamadosTable';

const DashboardPage: FC = () => {
  const [chamados, setChamados] = useState<Chamado[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // useEffect é um hook do React que executa uma função depois que o componente é renderizado.
  // Usamos aqui para buscar os dados da nossa API Node.js.
  useEffect(() => {
    const fetchChamados = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('http://localhost:3001/api/chamados');
        if (!response.ok) {
          throw new Error('Falha ao buscar dados dos chamados.');
        }
        const data = await response.json();
        setChamados(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchChamados();
  }, []); // O array vazio [] significa que este efeito rodará apenas uma vez.

  return (
    <Layout title="Dashboard - Chamados">
      <div className="dashboard-header">
        <h2>Dashboard de Chamados</h2>
        <button className="primary-button">Novo Chamado</button>
      </div>

      {isLoading && <p>Carregando chamados...</p>}
      {error && <p className="error-message">{error}</p>}
      
      {!isLoading && !error && (
        <ChamadosTable chamados={chamados} />
      )}
    </Layout>
  );
};

export default DashboardPage;