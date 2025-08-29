import React, { useRef, useState } from "react";
import Home from "../home/Home";

function Login() {
  const [isLogged, setIsLogged] = useState(false);
  const [error, setError] = useState("");
  const inputEmail = useRef<HTMLInputElement>(null);
  const inputSenha = useRef<HTMLInputElement>(null);

  function validar(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const email = inputEmail.current?.value || "";
    const senha = inputSenha.current?.value || "";

    // Regex simples para validar e-mail
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!email || !senha) {
      setError("Por favor, preencha todos os campos.");
      return;
    }
    if (!emailValido) {
      setError("Digite um e-mail válido.");
      return;
    }
    setError("");
    setIsLogged(true);
  }

  return (
    <>
      {isLogged ? (
        <>
          <button onClick={() => setIsLogged(false)}>Loggout</button>
          <Home />
        </>
      ) : (
        <form onSubmit={validar}>
          <fieldset>
            <legend>Login</legend>
            <input ref={inputEmail} type="email" placeholder="E-mail" />
            <br />
            <input ref={inputSenha} type="password" placeholder="Senha" />
          </fieldset>
          <button type="submit">Entrar</button>
          {error && <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>}
        </form>
      )}
    </>
  );
}

export default Login;