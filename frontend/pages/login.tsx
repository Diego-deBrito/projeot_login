
// 1. Importe o componente Image do Next.js
import Image from 'next/image'; 
import { useState, FormEvent, FC } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

const Login: FC = () => {
    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [error, setError] = useState<string>('');
    const router = useRouter();

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    };

    return (
        <>
            <Head>
                <title>Login - Sistema de Chamados</title>
            </Head>
            <div className="login-container">
                
                <div className="login-logo">
                    <Image 
                        src="/img/logo.png" 
                        alt="Logo da OMTX" 
                        width={180} 
                        height={50} 
                        priority 
                    />
                </div>
                <h2>Acesse sua conta</h2> 
                <form onSubmit={handleSubmit}>
                <label htmlFor='username'>Usuário: </label>
                <input
                    type="text"
                    id="username"
                    name="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Digite seu usuário"
                    required
                />
                <label htmlFor='password'>Senha: </label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Digite sua senha"
                    required
                />

                <button type="submit">Entrar</button>                </form>
                <div className='login-links'>
                        <a href="#">Esqueci minha senha</a>
                </div>
                {error && <div className="error-message">{error}</div>}
            </div>
        </>
    );
};

export default Login;