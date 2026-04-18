import Impressor from "../interfaces/impressor";
import Telefone from "../modelos/telefone";

export default class ImpressorTelefones implements Impressor {
    private telefones: Telefone[]

    constructor(telefones: Telefone[]) {
        this.telefones = telefones
    }

    imprimir(): string {
        if (this.telefones.length === 0) {
            return `| Telefones: nenhum cadastrado`
        }

        let impressao = `| Telefones:`
        this.telefones.forEach((telefone, indice) => {
            impressao += `\n| ${indice + 1} - (${telefone.Ddd}) ${telefone.Numero}`
        })
        return impressao
    }
}
