import ServicoDePagamento from '../src/servicoDePagamento.js';
import assert from 'node:assert';

describe('Classe de Serviços de Pagamento', () => {
  it('Validar que o pagamento seja adicionado à lista de pagamentos', () => {
    //Arrange
    const servicoDePagamento = new ServicoDePagamento();
    //Act
    servicoDePagamento.pagar('4456-2356-6958', 'Aguas de Manaus', 289.50);
    const pagamentos = servicoDePagamento.consultarUltimoPagamento();
    //Assert
    assert.equal(pagamentos.codBarraPagamento, '4456-2356-6958');
    assert.equal(pagamentos.empresaPaga, 'Aguas de Manaus');
    assert.equal(pagamentos.valorPago, 289.50);
    assert.equal(pagamentos.categoria, 'cara');
  });
  it('Validar se quando o valor for menor ou igual a 100.00, a categoria do pagamento seja "padrão"', () =>
    {
    //Arrange
    const servicoDePagamento = new ServicoDePagamento();
    //Act
    servicoDePagamento.pagar('1234-5678-9012', 'Eletrobras', 89.99);
    const pagamento = servicoDePagamento.consultarUltimoPagamento();
    //Assert
    assert.equal(pagamento.categoria, 'padrão');
  });
  it('Validar se quando o valor for maior que 100.00, a categoria do pagamento seja "cara"', () =>
    {
    //Arrange
    const servicoDePagamento = new ServicoDePagamento();
    //Act
    servicoDePagamento.pagar('5678-9012-3456', 'Vivo', 120.00);
    const pagamento = servicoDePagamento.consultarUltimoPagamento();
    //Assert
    assert.equal(pagamento.categoria, 'cara');
  });
  it ('Validar se após chamar o método pagar mais de uma vez, o último pagamento seja retornado corretamente', () => {
    //Arrange
    const servicoDePagamento = new ServicoDePagamento();
    //Act
    servicoDePagamento.pagar('9876-5432-1098', 'Amazon', 150.00);
    servicoDePagamento.pagar('1516-2658-4859', 'Magalu', 200.00);
    const pagamento = servicoDePagamento.consultarUltimoPagamento();
    //Assert
    assert.equal(pagamento.codBarraPagamento, '1516-2658-4859');
    assert.equal(pagamento.empresaPaga, 'Magalu');
    assert.equal(pagamento.valorPago, 200.00);
    assert.equal(pagamento.categoria, 'cara');
  });


})