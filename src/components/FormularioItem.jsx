function FormularioItem({
  novoItem,
  setNovoItem,
  adicionarItem,
  salvarItem,
  indiceEdicao,
}) {
  return (
    <div className="formulario">
      <input
        className="input"
        type="text"
        placeholder="Digite um produto"
        value={novoItem}
        onChange={(e) => setNovoItem(e.target.value)}
      />

      {indiceEdicao === null ? (
        <button className="botao botao-adicionar" onClick={adicionarItem}>
          Adicionar
        </button>
      ) : (
        <button className="botao botao-salvar" onClick={salvarItem}>
          Salvar
        </button>
      )}
    </div>
  );
}

export default FormularioItem;