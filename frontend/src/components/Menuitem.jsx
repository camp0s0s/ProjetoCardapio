import dados from "../data/dados"

const MenuItem = ({titulo,preco,img,descricao}) => {
  return (
    <article>
        <img src={img} alt={titulo}/>
        <div>
            <header>
                <h4>{titulo}</h4>
                <p>{preco.toFixed(2)}</p>
            </header>
            <p>{desc}</p>
        </div>
    </article>
  )
}

export default MenuItem