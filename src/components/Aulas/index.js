import React, {Component} from "react";
import FeedItem from '../Feed';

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
                        <FeedItem
                            key={item.id}
                            nome={item.nome}
                            mensagem={item.mensagem}
                            curtidas={item.curtidas}
                            comentarios={item.comentarios}
                        />
                    );
                })}
            </div>
        );
    }
}

class Aula43 extends Component {
    constructor(props) {
        super(props);
        this.state = {
            email: '',
            senha: '',
            genero: ''
        }
    }

    render(){
        return(
            <div>
                <h1>Aula 43 - Manipulando Formulários</h1>
                <h2>Cadastro</h2>
                <a>Email: </a>
                <input type= "email" placeholder="Digite seu e-mail" value={this.state.email} 
                onChange = {(e) => {this.setState({email: e.target.value})}}/><br/>
                <a>Senha: </a>
                <input type= "password" placeholder="Digite sua senha" value={this.state.senha}
                onChange = {(e) => {this.setState({senha: e.target.value})}}/><br/>
                <a>Gênero: </a>
                <select value = {this.state.genero} onChange={(e) => {this.setState({genero: e.target.value})}}>
                    <option value= 'masculino'>Masculino</option>
                    <option value= 'feminino'>Feminino</option>
                </select>
            </div>
        );
    }
}

export {Aula41, Aula42, Aula43};