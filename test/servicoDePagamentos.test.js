import ServicoDePagamentos from '../src/servicoDePagamentos.js';
import assert from 'node:assert';

describe('ServicoDePagamentos', () => {
  it('deve adicionar pagamento à lista de pagamentos', () => {
    const servico = new ServicoDePagamentos();
    servico.adicionarPagamento('111', 'Olx', 99);

    const ultimoPagamento = servico.consultarUltimoPagamento();

    assert.equal(ultimoPagamento.codigoDeBarras, '111');
    assert.equal(ultimoPagamento.empresa, 'Olx');
    assert.equal(ultimoPagamento.valor, 99);
    assert.equal(ultimoPagamento.categoria, 'padrão');
  });

  it('deve retornar o último pagamento adicionado com a categoria preenchida', () => {
    const servico = new ServicoDePagamentos();
    servico.adicionarPagamento('222', 'Mercado', 120);

    const ultimoPagamento = servico.consultarUltimoPagamento();

    assert.equal(ultimoPagamento.codigoDeBarras, '222');
    assert.equal(ultimoPagamento.empresa, 'Mercado');
    assert.equal(ultimoPagamento.valor, 120);
    assert.equal(ultimoPagamento.categoria, 'cara');
  });
});
