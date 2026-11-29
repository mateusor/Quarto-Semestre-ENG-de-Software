public class GestaoPedidosAvancada extends GestaoPedidosBase{

    public GestaoPedidosAvancada (int capacidadeInicial, double valorItemBase) throws Exception{

        super(capacidadeInicial, valorItemBase);
    }

    public GestaoPedidosAvancada (GestaoPedidosAvancada modelo) throws Exception{

        super(modelo);
    }

    @Override
    public void cancelarPedido(String nomeCliente) throws Exception{

        super.cancelarPedido(nomeCliente);

        if(this.quantidadePedidos <= this.pedidos.length*0.30 &&
            this.pedidos.length/2 >= this.capacidadeInicial){

            Pedido[] novo = new Pedido[this.pedidos.length/2];

            for(int i = 0; i < this.quantidadePedidos; i++){

                novo[i] = this.pedidos[i];
            }

            this.pedidos = novo;
        }
    }

    public int aplicarBrinde (String nomeCliente) throws Exception{

        if(nomeCliente == null || nomeCliente.trim().equals("")){
            throw new Exception("nome invalido");
        }

        // 1) guarda o número do 1º pedido do cliente e conta os de número diferente
        int primeiroNumero = -1;
        int numerosDiferentes = 0;

        for(int i = 0; i < this.quantidadePedidos; i++){

            if(this.pedidos[i].getNomeCliente().equals(nomeCliente)){

                if(primeiroNumero == -1){
                    primeiroNumero = this.pedidos[i].getNumeroPedido();
                }
                else if(this.pedidos[i].getNumeroPedido() != primeiroNumero){
                    numerosDiferentes++;
                }
            }
        }

        // nenhum número diferente do primeiro = não tem 2 pedidos distintos
        if(numerosDiferentes == 0){
            return 0;
        }

        // 2) acrescenta 1 item em todos os pedidos dele e conta
        int modificados = 0;

        for(int i = 0; i < this.quantidadePedidos; i++){

            if(this.pedidos[i].getNomeCliente().equals(nomeCliente)){

                this.pedidos[i].setQuantidadeItens(this.pedidos[i].getQuantidadeItens() + 1);

                modificados++;
            }
        }

        return modificados;
    }

    @Override
    public Object clone(){

        GestaoPedidosAvancada retorno = null;

        try{
            retorno = new GestaoPedidosAvancada(this);
        }
        catch(Exception erro){
        }

        return retorno;
    }
}