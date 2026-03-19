import { useState } from "react";
import Cabecalho from "./components/Cabecalho";
import FormularioItem from "./components/FormularioItem";
import ListaItens from "./components/ListaItens";

function App() {
  const [novoItem, setNovoItem] = useState("");
  const [itens, setItens] = useState([]);
  const [indiceEdicao, setIndiceEdicao] = useState(null);

  function adicionarItem() {
    if (novoItem.trim() === "") return;

    setItens([...itens, novoItem]);
    setNovoItem("");
  }

  function removerItem(index) {
    const novaLista = itens.filter((_, i) => i !== index);
    setItens(novaLista);
  }

  function editarItem(index) {
    setNovoItem(itens[index]);
    setIndiceEdicao(index);
  }

  function salvarItem() {
    if (novoItem.trim() === "") return;

    const novaLista = itens.map((item, index) =>
      index === indiceEdicao ? novoItem : item
    );

    setItens(novaLista);
    setNovoItem("");
    setIndiceEdicao(null);
  }

  return (
    <div className="container">
      <Cabecalho />
      <FormularioItem
        novoItem={novoItem}
        setNovoItem={setNovoItem}
        adicionarItem={adicionarItem}
        salvarItem={salvarItem}
        indiceEdicao={indiceEdicao}
      />
      <ListaItens
        itens={itens}
        removerItem={removerItem}
        editarItem={editarItem}
      />
    </div>
  );
}

export default App;