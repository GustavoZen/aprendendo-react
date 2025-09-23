import React, {Component} from 'react';

class Aula42 extends Component {
    constructor(props) {
        super(props);
        this.state = {
            feed: [
                {id:1, nome:"Gustavo", mensagem:"Olá, tudo bem?", curtidas:0, comentarios: 0},
                {id:2, nome:"Jorge", mensagem:"Salve, salve galerinha", curtidas:10, comentarios: 2},
                {id:3, nome:"Amanda", mensagem:"😘", curtidas:120, comentarios: 24},
            ]
        }
    }

    render(){
        return(
            <div>
                <h1>Aula 42 - Trabalhando com Listas</h1>
                { this.state.feed.map( (item) => {
                    return(
                        <section key={item.id} style={{borderBottom: '1px solid #ccc', marginBottom: '10px'}}>
                            <h3>{item.nome}</h3>
                            <a>{item.mensagem}</a>
                            <p>{item.curtidas} ❤️/ {item.comentarios} 🗨️</p>
                        </section>
                    );
                })}
            </div>
        );
    }
}

export default Aula42;