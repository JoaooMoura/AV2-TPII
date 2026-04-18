import Impressor from "../interfaces/impressor";
import Cliente from "../modelos/cliente";
import ImpressorDocumentos from "./impressorDocumentos";
import ImpressorEndereco from "./impressorEndereco";
import ImpressorTelefones from "./impressorTelefones";

export default class ImpressaorCliente implements Impressor {
    private cliente: Cliente
    private impressor!: Impressor

    constructor(cliente: Cliente) {
        this.cliente = cliente
    }
    imprimir(): string {
        let tipo = this.cliente.EhTitular ? 'Titular' : 'Dependente'
        let impressao = `****************************\n`
            + `| Tipo: ${tipo}\n`
            + `| Nome: ${this.cliente.Nome}\n`
            + `| Nome social: ${this.cliente.NomeSocial}\n`
            + `| Data de nascimento: ${this.cliente.DataNascimento.toLocaleDateString()}\n`
            + `| Data de cadastro: ${this.cliente.DataCadastro.toLocaleDateString()}`

        if (!this.cliente.EhTitular && this.cliente.Titular) {
            impressao += `\n| Titular: ${this.cliente.Titular.Nome}`
        }

        this.impressor = new ImpressorEndereco(this.cliente.Endereco)
        impressao = impressao + `\n${this.impressor.imprimir()}`

        this.impressor = new ImpressorTelefones(this.cliente.Telefones)
        impressao = impressao + `\n${this.impressor.imprimir()}`

        this.impressor = new ImpressorDocumentos(this.cliente.Documentos)
        let documentos = this.impressor.imprimir()
        if (documentos.length > 0) {
            impressao = impressao + `\n${documentos}`
        }

        if (this.cliente.EhTitular) {
            impressao += `\n| Dependentes: ${this.cliente.Dependentes.length}`
        }

        impressao = impressao + `\n****************************`
        return impressao
    }
}
