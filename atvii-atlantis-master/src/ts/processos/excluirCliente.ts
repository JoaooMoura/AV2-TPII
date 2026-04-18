import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";

export default class ExcluirCliente extends Processo {
    processar(): void {
        let clientes = Armazem.InstanciaUnica.Clientes
        if (clientes.length === 0) {
            console.log('Nenhum cliente cadastrado para exclusão.')
            return
        }

        console.log('Clientes disponíveis para exclusão:')
        clientes.forEach((cliente, indice) => {
            let tipo = cliente.EhTitular ? 'Titular' : 'Dependente'
            console.log(`${indice + 1} - ${cliente.Nome} (${tipo})`)
        })

        let indice = this.entrada.receberNumero('Qual o número do cliente que deseja excluir?') - 1
        if (indice < 0 || indice >= clientes.length) {
            console.log('Cliente não encontrado.')
            return
        }

        let cliente = clientes[indice]

        if (cliente.EhTitular) {
            let dependentes = [...cliente.Dependentes]
            dependentes.forEach(dependente => {
                let posicaoDependente = clientes.indexOf(dependente)
                if (posicaoDependente >= 0) {
                    clientes.splice(posicaoDependente, 1)
                }
            })
        } else if (cliente.Titular) {
            let dependentesTitular = cliente.Titular.Dependentes
            let posicaoDependenteTitular = dependentesTitular.indexOf(cliente)
            if (posicaoDependenteTitular >= 0) {
                dependentesTitular.splice(posicaoDependenteTitular, 1)
            }
        }

        clientes.splice(indice, 1)
        console.log('Cliente excluído com sucesso.')
    }
}
