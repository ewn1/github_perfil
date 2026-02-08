import { useEffect, useState } from "react"; // precisa ser importado do React para ser utilizado em componentes funcionais.

const Formulario = () => { //useState é utilizado para criar variáveis de estado em componentes funcionais, permitindo que o componente reaja a mudanças de dados e atualize a interface do usuário de forma dinâmica.
    const [materiaA, setMateriaA] = useState(0);
    const [materiaB, setMateriaB] = useState(0);
    const [materiaC, setMateriaC] = useState(0);
    const [nome, setNome] = useState("");

    useEffect (() => { // Este caso mostra o inicio e o encerramento do componente, ele faz um toggle no formulario com a função aplicada no App.jsx à tag personalizada. (ver App.jsx)
        console.log("O componente iniciou");

        return () => {
            console.log("O componente finalizou")
        }
    },[]);
    
    useEffect (() => {
        console.log("O estado nome mudou"); // useEffect irá alterar o comportamento do campo "nome".
    }, [nome]);

    useEffect (() => {
        console.log("materia A mudou para:" + materiaA); // useEffect irá alterar o comportamento do campo "materiaA" concatenando a string "materia A mudou para:" com o valor atual de materiaA. Sempre que o estado de materiaA for atualizado, essa mensagem será exibida no console.
    }, [materiaA]);

    const alteraNome = (evento) => {
        console.log(evento.target.value);
        setNome(estadoAnterior => { // o estadoAnterior é o valor atual do estado, antes de ser atualizado. Ele é passado como argumento para a função de atualização do estado (setNome) para garantir que a atualização seja baseada no valor mais recente do estado, evitando problemas de concorrência e garantindo que as atualizações sejam aplicadas corretamente.
            console.log(estadoAnterior);
            return evento.target.value;
        })
    }

    const renderizaResultado = () => {
        const soma = materiaA + materiaB + materiaC;
        const media = soma / 3;

        if (media >= 7) {
            return (<p>Olá {nome}, você aluno foi aprovado!</p>);
        } else {
            return (<p>Olá {nome}, você aluno foi reprovado!</p>);
        }
    };

    return (
        <form>
            <ul>
                {[1,2,3,4,5].map(item => (
                    <li key={item}>{item}</li> // o atributo key serve para referênciar ao React um valor único ao elemento.
                ))} {/* No react, é preciso retornar um elemento, por isso utilizamos o .map para iterar, passar por cada item e retornar cada item dentro do array */}
            </ul>

            <input type="text" placeholder="Nome do Aluno" onChange={alteraNome} />
            <input type="number" placeholder="Nota Matéria A" onChange={evento => setMateriaA(parseInt(evento.target.value))} />
            <input type="number" placeholder="Nota Matéria B" onChange={evento => setMateriaB(parseInt(evento.target.value))} />
            <input type="number" placeholder="Nota Matéria C" onChange={evento => setMateriaC(parseInt(evento.target.value))} />
            {renderizaResultado()}
        </form>
    )
}

export default Formulario;