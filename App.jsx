import { useState } from "react";

function App() {
  const [itens, setItens] = useState([]);
  const [novoItem, setNovoItem] = useState("");
  const [indiceEdicao, setIndiceEdicao] = useState(null);

  function adicionarItem() {
    if (novoItem.trim() === "") return;
    setItens([...itens, novoItem.trim()]);
    setNovoItem("");
  }

  function atualizarItem(index) {
    setNovoItem(itens[index]);
    setIndiceEdicao(index);
  }

  function salvarItem() {
    if (novoItem.trim() === "") return;
    const novaLista = itens.map((item, index) =>
      index === indiceEdicao ? novoItem.trim() : item
    );
    setItens(novaLista);
    setNovoItem("");
    setIndiceEdicao(null);
  }

  function removerItem(index) {
    const novaLista = itens.filter((_, i) => i !== index);
    setItens(novaLista);
    if (indiceEdicao === index) {
      setNovoItem("");
      setIndiceEdicao(null);
    }
  }

  return (
    <div className="container py-5" style={{ maxWidth: "560px" }}>
      <div className="card shadow-sm border-0">
        <div className="card-body p-4">
          <h2 className="h4 fw-bold text-primary mb-3 text-center">Controle de Itens</h2>

          <div className="input-group mb-3">
            <input
              type="text"
              className="form-control"
              value={novoItem}
              onChange={(e) => setNovoItem(e.target.value)}
              placeholder="Digite um item"
            />
            {indiceEdicao === null ? (
              <button type="button" className="btn btn-primary" onClick={adicionarItem}>
                Adicionar
              </button>
            ) : (
              <button type="button" className="btn btn-success" onClick={salvarItem}>
                Salvar
              </button>
            )}
          </div>

          {itens.length === 0 ? (
            <p className="text-muted text-center mb-0">Nenhum item cadastrado ainda.</p>
          ) : (
            <ul className="list-group">
              {itens.map((item, index) => (
                <li
                  key={index}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <span>{item}</span>
                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => atualizarItem(index)}
                    >
                      Atualizar
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => removerItem(index)}
                    >
                      Remover
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
