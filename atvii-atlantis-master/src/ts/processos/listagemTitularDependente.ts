import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import ImpressaorCliente from "../impressores/impressorCliente";
import Impressor from "../interfaces/impressor";

export default class ListagemTitularDependente extends Processo {
    private impressor!: Impressor

    processar(): void {
        let dependentes = Armazem.InstanciaUnica.Clientes.filter(cliente => !cliente.EhTitular)
        if (dependentes.length === 0) {
            console.log('Nenhum dependente cadastrado.')
            return
        }

        console.log('Dependentes disponíveis:')
        dependentes.forEach((dependente, indice) => {
            console.log(`${indice + 1} - ${dependente.Nome}`)
        })

        let indice = this.entrada.receberNumero('Qual o número do dependente?') - 1
        if (indice < 0 || indice >= dependentes.length) {
            console.log('Dependente não encontrado.')
            return
        }

        let dependente = dependentes[indice]
        if (!dependente.Titular) {
            console.log('O cliente selecionado não possui titular vinculado.')
            return
        }

        console.log(`Titular de ${dependente.Nome}:`)
        this.impressor = new ImpressaorCliente(dependente.Titular)
        console.log(this.impressor.imprimir())
    }
}
