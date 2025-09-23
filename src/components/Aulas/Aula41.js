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
                <p>Seja bem vindo(a)!<p></p><button onClick={this.sair}>Sair</button></p> : 
                <p>Você não está logado!<p></p><button onClick={this.entrar}>Entrar</button></p>}
            </div>
        );
    }
}

export default Aula41;