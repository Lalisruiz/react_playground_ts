import { useState } from "react";

function Contador() {
  const [valor, setValor] = useState(0);
  const [incremento, setIncremento] = useState(1);
  const [maior, setMaior] = useState(0);
  const [menor, setMenor] = useState(0);

  function incrementar() {
    const novoValor = valor + incremento;
    setValor(novoValor);
    if (novoValor > maior) setMaior(novoValor);
    if (novoValor < menor) setMenor(novoValor);
  }

  function diminuir() {
    const novoValor = valor - incremento;
    setValor(novoValor);
    if (novoValor > maior) setMaior(novoValor);
    if (novoValor < menor) setMenor(novoValor);
  }

  function resetar() {
    setValor(0);
    setMaior(0);
    setMenor(0);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = parseInt(e.target.value, 10);
    setIncremento(isNaN(val) ? 1 : val);
  }

  return (
    <>
      <h1>Componente Contador</h1>
      <p>O valor atual é: {valor}</p>
      <div style={{ marginBottom: '1rem' }}>
        <label>
          Incremento:
          <input
            type="number"
            value={incremento}
            min={1}
            onChange={handleChange}
            style={{ width: '60px', marginLeft: '0.5rem' }}
          />
        </label>
      </div>
      <button onClick={incrementar}>Incrementar</button>
      <button onClick={diminuir} disabled={valor === 0}>Diminuir</button>
      <button onClick={resetar} style={{ marginLeft: '1rem' }}>Resetar</button>
      <div style={{ marginTop: '1rem' }}>
        <span>Maior valor: {maior}</span> | <span>Menor valor: {menor}</span>
      </div>
      {valor === 10 && (
        <p style={{ color: 'green', fontWeight: 'bold', marginTop: '1rem' }}>
          Parabéns, chegou a 10!
        </p>
      )}
    </>
  );
}

export default Contador;