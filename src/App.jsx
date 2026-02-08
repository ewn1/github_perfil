import { useState } from "react"; // é melhor importar pacotes do NODE (npm) antes dos demais arquivos.
import Perfil from "./components/Perfil"; // o react sabe que ao não declarar o nome do arquivo, ele irá procurar por um arquivo index.js ou .jsx.
import Formulario from "./components/Formulario";
import ReposList from "./components/ReposList";

function App() { // componente principal da aplicação, onde os outros componentes são renderizados para serem exibidos na tela. O nome do componente deve começar com letra maiúscula, para que o React possa diferenciá-lo de elementos HTML nativos.
  const [formularioEstaVisivel, setFormularioEstaVisivel] = useState(true)
  const [nomeUsuario, setNomeUsuario] = useState('');
  
  return(
    <>
      <input type="text" onBlur={(e) => setNomeUsuario(e.target.value)} />

      {nomeUsuario.length > 3 && (
        <>
          <Perfil nomeUsuario={nomeUsuario}/>
          <ReposList nomeUsuario={nomeUsuario}/>
        </>
      )}

      {/* {formularioEstaVisivel && ( // esta função condiciona o aparecimento e o desaparecimento do formulário pela ação de click do botão, é um toggle
        <Formulario /> 
      )} 

      <button onClick={() => setFormularioEstaVisivel(!formularioEstaVisivel)} type="button">toggle form</button> */}
    </>
  )
}

export default App;
