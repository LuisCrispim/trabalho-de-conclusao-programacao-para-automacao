export default class ServicoDePagamentos {
    #pagamentos

    constructor(){
        this.#pagamentos = [];
    }

    adicionarPagamento(codigoDeBarras, empresa, valor){
        this.#pagamentos.push({
            codigoDeBarras: codigoDeBarras,
            empresa: empresa,
            valor: valor,
            categoria: ''
        })
    }

    consultarUltimoPagamento(){
        const ultimoPagamento = this.#pagamentos.at(-1);
        ultimoPagamento.categoria = ultimoPagamento.valor > 100.00 ? 'cara' : 'padrão';
        return ultimoPagamento;
    }

}

const servicoDePagamentos = new ServicoDePagamentos();



