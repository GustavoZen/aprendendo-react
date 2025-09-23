import React, {Component} from 'react';

class FeedItem extends Component {
    render(){
        return(
            <section key= {this.props.id} style={{borderBottom: '1px solid #ccc', marginBottom: '10px'}}>
                <h3>{this.props.nome}</h3>
                <a>{this.props.mensagem}</a>
                <p>{this.props.curtidas} ❤️/ {this.props.comentarios} 🗨️</p>
            </section>
        );
    }
}

export default FeedItem;