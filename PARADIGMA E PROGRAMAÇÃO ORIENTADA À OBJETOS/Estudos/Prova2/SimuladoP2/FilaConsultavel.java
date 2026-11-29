// QUESTÃO 2 — a resposta da prova.

public class FilaConsultavel <X> extends Fila <X> implements Cloneable{
    
    public FilaConsultavel (int tamanho) throws Exception{

        super(tamanho);
    }

    public int getQuantidade(){

        return this.ultimo + 1;
    }

    public boolean isVazia(){

        if(this.ultimo == -1){

            return true;
        }

        return false;
    }

    public boolean isCheia(){

        if(this.ultimo + 1 == this.elemento.length){
            return true;
        }

        return false;
    }

   
    public FilaConsultavel (FilaConsultavel <X> modelo) throws Exception{

        super(modelo);
    }

    @Override

    public Object clone (){

        FilaConsultavel <X> retorno = null;

        try{
            retorno = new FilaConsultavel <X> (this);
        }

        catch (Exception erro){}

        return retorno;
    }
}
