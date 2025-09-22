import { FC, ReactNode } from 'react';
import Head from 'next/head';
import Link from 'next/link';

type LayoutProps = {
  children: ReactNode;
  title?: string;
};

const Layout: FC<LayoutProps> = ({ children, title = 'Sistema de Chamados' }) => {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>

      <header className="main-header">
        <div className="header-content">
          <Link href="/"><h1>OMTX Chamados</h1></Link>
          <nav>
            /*  links de navegação aqui no futuro */
            <button className="logout-button">Sair</button>
          </nav>
        </div>
      </header>

      <main className="main-content">
        {children}
      </main>
    </>
  );
};

export default Layout;