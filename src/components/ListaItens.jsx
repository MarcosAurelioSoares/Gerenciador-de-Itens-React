function ListaItens({ itens, removerItem, editarItem }) {
  if (itens.length === 0) {
    return <p className="vazio">Nenhum produto cadastrado ainda.</p>;
  }

  return (
    <ul className="lista">
      {itens.map((item, index) => (
        <li className="item" key={index}>
          <span className="item-nome">{item}</span>

          <div className="acoes">
            <button
              className="botao botao-editar"
              onClick={() => editarItem(index)}
            >
              Editar
            </button>

            <button
              className="botao botao-remover"
              onClick={() => removerItem(index)}
            >
              Remover
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ListaItens;