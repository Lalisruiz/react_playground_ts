import { useState } from "react"

function Contador() {
  const [valor, setValor] = useState(0);

  function handleClick(decrement: boolean) {
    setValor(valor + (decrement ? -1 : 1));
  }

  return (
    <>
      <h1>Componente Contador</h1>
      <p>O valor atual é: {valor}</p>
      <button onClick={() => handleClick(false)}>Incrementar</button>
      <button onClick={() => handleClick(true)}>Diminuir</button>
    </>
  )
}

export default Contador