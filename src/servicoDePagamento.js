/*
	Crie uma classe que possua dois métodos: um para realizar pagamento e outro para consultar o 
    ultimo pagamento. Pagamentos serão armazenados como objetos Javascript dentro de uma lista de
    pagamentos. Cada pagamento terá as propriedades: Código de Barras, Empresa e Valor. 
    Quando o pagamento for realizado, e o valor for maior que 100.00, o pagamento também terá uma 
    propriedade chamada categoria definida pela propria função como  'cara', caso contrario, 
    a propriedade categoria ficará como 'padrão'. O método de consultar trará apenas o último 
    pagamento
    ex. 
  const servicoDePagamento = new ServicoDePagamento();
  servicoDePagamento.pagar('0987-7656-3475', 'Samar', 156.87);
  console.log(servicoDePagamento.consultarUltimoPagamento());
  {
     codigoBarras: '0987-7656-3475',
     empresa: 'Samar',
     valor: 56.87,
     categoria: 'cara'
  }
*/

export default class ServicoDePagamento{
  #pagamentos
  
  constructor(){
    this.#pagamentos = [];
  }
  pagar(codBarra,empresa,valor){
    let catPagto = 'padrão';
    if(valor > 100.00){
      catPagto = 'cara';
    }
    this.#pagamentos.push({
      codBarraPagamento: codBarra,
      empresaPaga: empresa,
      valorPago: valor,
      categoria: catPagto
    });
    
  }
  consultarUltimoPagamento(){
    return this.#pagamentos.at(-1);
  }
}
