import { useEffect, useState } from "react"

import styles from './ReposList.module.css';

const ReposList = ({ nomeUsuario }) => {
    const [repos, setRepos] = useState([]);

    useEffect(() => {
        fetch(`https://api.github.com/users/${nomeUsuario}/repos`) //fetch para fazer a requisição API, é o GET
        .then(res => res.json()) // .then para ter o retorno de uma promisse, .json é como queremos a extensão do arquivo.
        .then(resJson => { // este é para retornar a resposta no console.
            setRepos(resJson); // para inserir o conteúdo dentro do "repos"
        })
    }, [nomeUsuario])

    return (
        <div className="container">
            <ul className={styles.list}>
            {repos.map(({id, name, language, html_url}) => (
                <li className={styles.listItem} key={id}>
                    <div className={styles.itemName}>
                        <b>Nome:</b> 
                        {name}
                    </div>
                    <div className={styles.itemLanguage}>
                        <b>Linguagem:</b> 
                        {language}
                    </div>
                    <a className={styles.itemLink} target="_blank" href={html_url}>Visitar no Github</a> {/* o target="_blank" é para abrir o href em outra página */}
                    
                </li>
            ))}
            </ul>
        </div>
    )
}

export default ReposList