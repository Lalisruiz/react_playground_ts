import { useEffect, useState } from "react";

function Tarefa() {

  const [completed, setCompleted] = useState(false);
  const [tarefa, setTarefa] = useState('');
  
  useEffect(() => {
    if (completed) {
      setTarefa('Parabéns! Tarefa concluída.');
    } else {
      setTarefa('Nova Tarefa');
    }
  }, [completed]);

  return (
    <div>
      <h1>Componente Tarefa</h1>
      <p>{tarefa}</p>
      <button onClick={() => setCompleted(!completed)}>
        {completed ? 'Desfazer' : 'Concluir'}
      </button>
    </div>
  )
}

export default Tarefa