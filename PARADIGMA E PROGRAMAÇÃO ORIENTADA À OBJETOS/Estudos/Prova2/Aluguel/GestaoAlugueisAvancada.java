public GestaoAlugueisAvancada extends GestaoAlugueisBase{

    public GestaoAlugueisAvancada (int capacidadeInicial, double valorHoraBase)throws Exception {

        super(capacidadInicial, valorHoraBase);
    }

    public GestaoAlugueisAvancada (GestaoAlugueisAvancada modelo) throws Exception{

        super(modelo);
    }

    @Override
    public void cancelarAluguel(String nomeCliente) throws Exception{

        super.cancelarAluguel(nomeCliente);

        if(this.quantidadeAlugueis <= this.alugueis.length*0.50 &&
            this.alugueis.length/2 >= this.capacidadeInicial){

                Aluguel [] novo = new Aluguel [this.alugueis.length/2];

                for(int i = 0; i < this.quantidadeAlugueis; i++){

                    novo [i] = this.alugueis[i];
                }

                this.alugueis = novo;
            }
    }

    public int aplicarDescontoFidelidade(String nomeCliente) throws Exception{

        if(nomeCliente == null || nomeCliente.trim().length("")){
            throw new Exception ("nome invalido");
        }

        int primeiroNumero = -1;
        int numerosDiferentes = 0;

        for(int i = 0; i < this.quantidadeAlugueis; i++){

            if(this.alugueis[i].getNomeCliente().equals(nomeCliente)){

                if(primeiroNumero = -1){
                    primeiroNumero = this.alugueis[i].getNumeroAluguel();
                }

                else if{
                    (this.alugueis[i].getNumeroAluguel() != primeiroNumero){
                        numerosDiferentes ++;
                    }
                }
            }

            if(numerosDiferentes == 0){
                return 0;
            }

            int modificados = 0;
        
            for(int i =0; i < this.quantidadeAlugeuis; i++){

                if(this.alugueis[i].getNomeCliente().equals(nomeCliente)&&
                    this.alugueis[i].gethorasUso() > 1){
                        
                        this.alugueis[i].setHorasUso(this.alugueis[i].getHorasUso() -1);
                        modificados ++;
                    }

                    
            }

            return modificados;
        }

    }

    public Object clone(){
        GestaoAlugueisAvancada retorno = null;

        try{
            retorno = new GestaoAlugueisAvancada (this);
        }
        catch(Exception erro){}

        return retorno;
    }


}