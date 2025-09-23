import React, {Component} from 'react';

class Aula41 extends Component {
    constructor(props) {
        super(props);
        this.state = {
            logado:false
        }
    }

    entrar = () => {
        this.setState({logado:true});
    }

    sair = () => {
        this.setState({logado:false});
    }

    render(){
        return(
            <div>
                <h1>Aula 41 - Visualização Condicional</h1>
                {this.state.logado ? 
                <p>
                    Seja bem vindo(a)!
                    <a>
                        <button onClick={this.sair}>Sair</button>
                    </a>
                </p> : 
                <p>
                    Você não está logado!
                    <a>
                        <button onClick={this.entrar}>Entrar</button>
                    </a>
                </p>}
            </div>
        );
    }
}

export default Aula41;