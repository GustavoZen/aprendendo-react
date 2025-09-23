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
                <h2>Login</h2>
                <a>Email: </a>
                <input type= "email" placeholder="Digite seu e-mail" value={this.state.email} 
                onChange = {(e) => {this.setState({email: e.target.value})}}/><br/>
                <a>Senha: </a>
                <input type= "password" placeholder="Digite sua senha" value={this.state.senha}
                onChange = {(e) => {this.setState({senha: e.target.value})}}/><br/>
                <a>{this.state.erro !== '' ? this.state.erro : ''}</a>
            </div>
        );
    }
}

class Aula44 extends Component{
    constructor(props){
        super(props);
        this.state = {
            formData: {
                nome: '',
                email: '',
                senha: '',
                genero: ''
            },
            loginFormData: {
                email: '',
                senha: '',
                erro: ''
            },
            listaPessoas: []
        }
    }

    formDataChange = (e) => {
        let novoForm = this.state.formData;
        novoForm[e.target.name] = e.target.value;
        this.setState({formData: novoForm});
    }

    formDataLoginChange = (e) => {
        let novoForm = this.state.loginFormData;
        novoForm[e.target.name] = e.target.value;
        this.setState({loginFormData: novoForm});
    }

    removerPessoa = (index) => {
        const novaLista = this.state.listaPessoas.filter((_, i) => i !== index);
        this.setState({ listaPessoas: novaLista });
    }

    logar = (e) =>{
        e.preventDefault();
        const { email, senha } = this.state.loginFormData;
        const pessoa = this.state.listaPessoas.find(p => p.email === email);

        if (!pessoa) {
        // email não cadastrado
        this.setState({
            loginFormData: { ...this.state.loginFormData, erro: 'Email não cadastrado' }
        });
        return;
        }
        if (pessoa.senha !== senha) {
        // senha incorreta
        this.setState({
            loginFormData: { ...this.state.loginFormData, erro: 'Senha incorreta' }
        });
        return;
        }
        // login bem-sucedido
        this.setState({
        loginFormData: { ...this.state.loginFormData, erro: '' }
        });
        alert(`Bem-vindo, ${pessoa.nome}!`);
    }

    render(){
        return(
            <div>
                <div>
                    <h1>Aula 44/45 - Praticando Formulários 1 e 2</h1>
                    <h2>Cadastro</h2>
                    <form onSubmit={(e) => {this.setState({listaPessoas: [...this.state.listaPessoas,
                        this.state.formData]});
                        this.setState({formData: {nome:'', email:'', senha:'', genero:''}});
                        e.preventDefault();}}>
                        <label>Nome: </label>
                        <input type="text" name ="nome" value={this.state.formData.nome} onChange = {this.formDataChange}/><br/>
                        <label>Email: </label>
                        <input type="text" name = "email" value={this.state.formData.email} onChange = {this.formDataChange}/><br/>
                        <label>Senha: </label>
                        <input type="password" name="senha"value={this.state.formData.senha} onChange = {this.formDataChange}/><br/>
                        <label>Gênero: </label>
                        <select value = {this.state.formData.genero} name="genero" onChange={this.formDataChange}>
                            <option value= 'masculino'>Masculino</option>
                            <option value= 'feminino'>Feminino</option>
                            <option value= 'outro'>Outro</option>
                        </select>
                        <button type="submit">Cadastrar</button>
                    </form>
                </div>
                <div>
                    <h2>Pessoas Cadastradas</h2>
                    {this.state.listaPessoas.map( (item, index) => {return(
                        <section key={index} style={{borderBottom: '1px solid #ccc', marginBottom: '10px'}}>
                            <p>{index + 1}. {item.nome}<button onClick={() => this.removerPessoa(index)}>Remover</button></p>
                        </section>
                    )})}
                </div>
                <div>
                    <h2>Login</h2>
                    <form onSubmit={(e) => this.logar(e)}>
                        <label>Email: </label>
                        <input type="text" name="email" value={this.state.loginFormData.email} onChange = {this.formDataLoginChange} /><br/>
                        <label>Senha: </label>
                        <input type="password" name="senha" value={this.state.loginFormData.senha} onChange = {this.formDataLoginChange}/><br/>
                        <a>{this.state.loginFormData.erro}</a>
                        <button type="submit">Entrar</button>
                    </form>
                </div>

            </div>
        );
    }
}

export {Aula41, Aula42, Aula43, Aula44};