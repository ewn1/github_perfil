import styles from './Perfil.module.css' // Importação do arquivo de estilos para o componente Perfil

const Perfil = ({nomeUsuario}) => {
    return (
        <header className={styles.header}> {/* importamos o styles e acessamos com conotação . a classe css header criada no arquivo module.css */}
            <img className={styles.avatar} src={`https://github.com/${nomeUsuario}.png`} alt="Avatar do usuário" />
            <h1 className={styles.name}>
                {nomeUsuario}
            </h1>
        </header>
    )
}

export default Perfil;