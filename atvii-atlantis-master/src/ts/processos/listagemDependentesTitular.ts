import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import ImpressaorCliente from "../impressores/impressorCliente";
import Impressor from "../interfaces/impressor";
import Cliente from "../modelos/cliente";

export default class ListagemDependentesTitular extends Processo {
    private impressor!: Impressor

    processar(): void {
        let titulares = Armazem.InstanciaUnica.Clientes.filter(cliente => cliente.EhTitular)
        if (titulares.length === 0) {
            console.log('Nenhum titular cadastrado.')
            return
        }

        console.log('Titulares disponíveis:')
        titulares.forEach((titular, indice) => {
            console.log(`${indice + 1} - ${titular.Nome}`)
        })

        let indice = this.entrada.receberNumero('Qual o número do titular?') - 1
        if (indice < 0 || indice >= titulares.length) {
            console.log('Titular não encontrado.')
            return
        }

        let titular = titulares[indice]
        console.log(`Dependentes de ${titular.Nome}:`)
        if (titular.Dependentes.length === 0) {
            console.log('Este titular não possui dependentes cadastrados.')
            return
        }

        titular.Dependentes.forEach((dependente: Cliente) => {
            this.impressor = new ImpressaorCliente(dependente)
            console.log(this.impressor.imprimir())
        })
    }
}
