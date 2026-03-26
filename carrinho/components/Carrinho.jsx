import style from './Carrinho.module.css'

function Carrinho({ itens }) {
    const calcularTotal = () => {  
        return itens.reduce((total, item) => total + item.preco, 0);
    };

    return (
        <div className={style.containerCarrinho}>
            <h2 className={style.subTitulo}>🛒Resumo da Compra</h2>
            <div className={style.listaProdutos}>
                {itens.map((item) => (
                    <div key={item.id} className={style.cardItem}>
                        <img src={item.imagem} alt={item.nome} className={style.fotoProduto} />
                        <div className={style.infoProduto}>
                            <h3>{item.nome}</h3>
                            <p>Quantidade: {item.quantidade}</p>
                        </div>
                            <p className={style.precoBox}>R$ {item.preco.toFixed(2)}</p>
                    </div>
                ))} 
            </div>
            <div className={style.linhaDivisoria}></div>
            <div className={style.totalBox}>
                <p>Total a pagar:</p>
                <strong className={style.valorDestaque}>R$ {calcularTotal().toFixed(2)}</strong>
            </div>
            <button className={style.botaoFinalizar}>Finalizar Compra</button>
        </div>
    );
}

export default Carrinho