import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import Cliente from "../modelos/cliente";
import Endereco from "../modelos/endereco";
import Telefone from "../modelos/telefone";
import CadastrarDocumentosCliente from "./cadastrarDocumentosCliente";

export default class CadastroClienteDependente extends Processo {
    processar(): void {
        console.log('Iniciando o cadastro de um novo cliente dependente...')
        let titulares = Armazem.InstanciaUnica.Clientes.filter(cliente => cliente.EhTitular)
        if (titulares.length === 0) {
            console.log('Nenhum cliente titular cadastrado. Cadastre um titular primeiro.')
            return
        }

        console.log('Titulares disponíveis:')
        titulares.forEach((titular, indice) => {
            console.log(`${indice + 1} - ${titular.Nome}`)
        })

        let indice = this.entrada.receberNumero('Qual o número do titular responsável?') - 1
        if (indice < 0 || indice >= titulares.length) {
            console.log('Titular não encontrado.')
            return
        }

        let titular = titulares[indice]
        let nome = this.entrada.receberTexto('Qual o nome do dependente?')
        let nomeSocial = this.entrada.receberTexto('Qual o nome social do dependente?')
        let dataNascimento = this.entrada.receberData('Qual a data de nascimento do dependente?')
        let dependente = new Cliente(nome, nomeSocial, dataNascimento)
        dependente.Titular = titular
        dependente.Endereco = titular.Endereco.clonar() as Endereco
        dependente.Telefones.length = 0
        titular.Telefones.forEach((telefone: Telefone) => {
            dependente.Telefones.push(telefone.clonar() as Telefone)
        })

        this.processo = new CadastrarDocumentosCliente(dependente)
        this.processo.processar()

        titular.Dependentes.push(dependente)
        Armazem.InstanciaUnica.Clientes.push(dependente)

        console.log('Finalizando o cadastro do cliente dependente...')
    }
}
