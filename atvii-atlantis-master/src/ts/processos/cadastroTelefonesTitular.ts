import Processo from "../abstracoes/processo";
import Cliente from "../modelos/cliente";
import Telefone from "../modelos/telefone";

export default class CadastroTelefonesTitular extends Processo {
    private cliente: Cliente

    constructor(cliente: Cliente) {
        super()
        this.cliente = cliente
    }

    processar(): void {
        console.log('Coletando os telefones do cliente...')
        let continuar = true
        while (continuar) {
            let ddd = this.entrada.receberTexto('Qual o DDD do telefone?')
            let numero = this.entrada.receberTexto('Qual o número do telefone?')
            let telefone = new Telefone(ddd, numero)
            this.cliente.Telefones.push(telefone)
            let resposta = this.entrada.receberTexto('Deseja cadastrar outro telefone? (s/n)').toLowerCase()
            continuar = resposta === 's'
        }
    }
}
