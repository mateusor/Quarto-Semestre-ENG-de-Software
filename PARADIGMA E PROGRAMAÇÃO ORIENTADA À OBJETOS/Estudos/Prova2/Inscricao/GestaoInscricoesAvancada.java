public class GestaoInscricoesAvancada extends GestaoInscricoesBase{

    public GestaoInscricoesAvancada (int capacidadeInicial, double valorOficinaBase) throws Exception{

        super(capacidadeInicial, valorOficinaBase);
    }

    public GestaoInscricoesAvancada (GestaoInscricoesAvancada modelo) throws Exception{

        super(modelo);
    }

    @Override
    public void cancelarInscricao(String nomeParticipante) throws Exception{

        super.cancelarInscricao(nomeParticipante);

        if(this.quantidadeInscricoes <= this.inscricoes.length * 0.40 &&
            this.inscricoes.length/2 >= this.capacidadeInicial){

                Inscricao[] novo = new Inscricao[this.inscricoes.length/2];

                for (int i = 0; i < this.quantidadeInscricoes; i++){

                    novo[i] = this.inscricoes[i];
                }

                this.inscricoes = novo;
            }
    }

    public int acrescentarOficinaNaMenor (String nomeParticipante) throws Exception{

        // 1) valida
        if(nomeParticipante == null || nomeParticipante.trim().equals("")){

            throw new Exception("Nome invalido");
        }

        // 2) conta
        int numerosDeInscricoes = 0;

        for (int i = 0; i < this.quantidadeInscricoes; i++){

            if(this.inscricoes[i].getNomeParticipante().equals(nomeParticipante)){

                numerosDeInscricoes++;
            }
        }

        // 3) testa
        if(numerosDeInscricoes < 2){

            return 0;
        }

        // 4) acha a POSIÇÃO da menor ("<": no empate fica a primeira)
        int posicaoDaMenor = -1;

        for (int i = 0; i < this.quantidadeInscricoes; i++){

            if(this.inscricoes[i].getNomeParticipante().equals(nomeParticipante)){

                if(posicaoDaMenor == -1 ||
                   this.inscricoes[i].getQuantidadeOficinas() < this.inscricoes[posicaoDaMenor].getQuantidadeOficinas()){

                    posicaoDaMenor = i;
                }
            }
        }

        // 5) acrescenta 1 oficina (getter + setter)
        Inscricao menor = this.inscricoes[posicaoDaMenor];

        menor.setQuantidadeOficinas(menor.getQuantidadeOficinas() + 1);

        // 6) retorna o NÚMERO da inscrição
        return menor.getNumeroInscricao();
    }

    @Override
    public Object clone(){

        GestaoInscricoesAvancada retorno = null;

        try{
            retorno = new GestaoInscricoesAvancada(this);
        }

        catch(Exception erro){

        }

        return retorno;
    }
}