import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import Cliente from "../modelos/cliente";
import Endereco from "../modelos/endereco";
import Telefone from "../modelos/telefone";

export default class EditarCliente extends Processo {
    processar(): void {
        let clientes = Armazem.InstanciaUnica.Clientes
        if (clientes.length === 0) {
            console.log('Nenhum cliente cadastrado para edição.')
            return
        }

        console.log('Clientes disponíveis para edição:')
        clientes.forEach((cliente, indice) => {
            let tipo = cliente.EhTitular ? 'Titular' : 'Dependente'
            console.log(`${indice + 1} - ${cliente.Nome} (${tipo})`)
        })

        let indice = this.entrada.receberNumero('Qual o número do cliente que deseja editar?') - 1
        if (indice < 0 || indice >= clientes.length) {
            console.log('Cliente não encontrado.')
            return
        }

        let cliente = clientes[indice]
        cliente.Nome = this.entrada.receberTexto('Qual o novo nome do cliente?')
        cliente.NomeSocial = this.entrada.receberTexto('Qual o novo nome social do cliente?')
        cliente.DataNascimento = this.entrada.receberData('Qual a nova data de nascimento do cliente?')

        if (cliente.EhTitular) {
            let editarEndereco = this.entrada.receberTexto('Deseja editar o endereço do titular? (s/n)').toLowerCase()
            if (editarEndereco === 's') {
                let rua = this.entrada.receberTexto('Qual a rua?')
                let bairro = this.entrada.receberTexto('Qual o bairro?')
                let cidade = this.entrada.receberTexto('Qual a cidade?')
                let estado = this.entrada.receberTexto('Qual o estado?')
                let pais = this.entrada.receberTexto('Qual o país?')
                let codigoPostal = this.entrada.receberTexto('Qual o código postal?')
                cliente.Endereco = new Endereco(rua, bairro, cidade, estado, pais, codigoPostal)
                cliente.Dependentes.forEach(dependente => {
                    dependente.Endereco = cliente.Endereco.clonar() as Endereco
                })
            }

            let editarTelefones = this.entrada.receberTexto('Deseja substituir os telefones do titular? (s/n)').toLowerCase()
            if (editarTelefones === 's') {
                cliente.Telefones.length = 0
                let continuar = true
                while (continuar) {
                    let ddd = this.entrada.receberTexto('Qual o DDD do telefone?')
                    let numero = this.entrada.receberTexto('Qual o número do telefone?')
                    cliente.Telefones.push(new Telefone(ddd, numero))
                    let resposta = this.entrada.receberTexto('Deseja cadastrar outro telefone? (s/n)').toLowerCase()
                    continuar = resposta === 's'
                }
                cliente.Dependentes.forEach(dependente => {
                    dependente.Telefones.length = 0
                    cliente.Telefones.forEach(telefone => {
                        dependente.Telefones.push(telefone.clonar() as Telefone)
                    })
                })
            }
        }

        console.log('Cliente editado com sucesso.')
    }
}
