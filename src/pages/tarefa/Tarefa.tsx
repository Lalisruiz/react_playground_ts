import { useState } from "react";

function Tarefa() {
  const [completed, setCompleted] = useState(false);
  const [tarefa, setTarefa] = useState('Nova Tarefa');
  const [editando, setEditando] = useState(false);
  const [input, setInput] = useState(tarefa);
  const [dataConclusao, setDataConclusao] = useState<string | null>(null);

  function concluirOuDesfazer() {
    if (!completed) {
      setCompleted(true);
      setDataConclusao(new Date().toLocaleString());
    } else {
      setCompleted(false);
      setDataConclusao(null);
    }
  }

  function salvarEdicao() {
    setTarefa(input);
    setEditando(false);
  }

  return (
    <div>
      <h1>Componente Tarefa</h1>
      {editando ? (
        <>
          <input value={input} onChange={e => setInput(e.target.value)} />
          <button onClick={salvarEdicao}>Salvar</button>
          <button onClick={() => setEditando(false)}>Cancelar</button>
        </>
      ) : (
        <>
          <p>{tarefa}</p>
          <button onClick={() => setEditando(true)}>Editar</button>
        </>
      )}
      <button onClick={concluirOuDesfazer} style={{ marginLeft: '1rem' }}>
        {completed ? 'Desfazer' : 'Concluir'}
      </button>
      {completed && dataConclusao && (
        <p style={{ color: 'green', marginTop: '1rem' }}>Concluída em: {dataConclusao}</p>
      )}
    </div>
  );
}

export default Tarefa;