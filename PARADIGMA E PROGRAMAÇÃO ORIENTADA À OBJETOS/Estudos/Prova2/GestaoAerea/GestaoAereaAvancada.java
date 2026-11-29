public class GestaoAereaAvancada extends GestaoAereaBase
{
    public GestaoAereaAvancada (int tamanho, double valorBagagemBase) throws Exception
    {
        super (tamanho, valorBagagemBase);
    }

    public GestaoAereaAvancada (GestaoAereaAvancada modelo) throws Exception
    {
        super (modelo);
    }


    @Override
    public void cancelarVoo (String nome) throws Exception
    {

        super.cancelarVoo (nome);


        if (this.quantidadeVoos <= this.voos.length*0.25 &&
            this.voos.length/2 >= this.capacidadeInicial)
        {
             Voo[] novo = new Voo [this.voos.length/2];

            for (int i=0; i<this.quantidadeVoos; i++)
                novo[i] = this.voos[i];


            this.voos = novo;
        }
    }

    /* =====================================================================
     *  ITEM 3 (3,0) — aplicarDescontoFrequente
     *
     *  O enunciado pede:
     *    - se o passageiro tiver 2 ou mais voos -> 15% de desconto nas
     *      bagagens de TODOS os voos dele
     *    - retornar quantos voos foram modificados
     *
     *  Exemplo para acompanhar: voos = [Ana(4 bag), Bia(2 bag), Ana(10 bag)]
     *  e chamamos aplicarDescontoFrequente("Ana"):
     * ===================================================================== */
    public int aplicarDescontoFrequente (String nome) throws Exception
    {
        // PASSO 1 — VALIDA. Este método NÃO existe na mãe, então não há
        // super para chamar: a validação é nossa.
        // Ordem importa: null primeiro, senão nome.trim() estoura.
        if (nome==null || nome.trim().equals(""))
            throw new Exception ("Nome invalido");

        // PASSO 2 — CONTA quantos voos são desse passageiro.
        //   i=0: Ana == Ana -> qtd=1
        //   i=1: Bia != Ana -> continua 1
        //   i=2: Ana == Ana -> qtd=2
        // Use getNomePassageiro(): os atributos do Voo são private.
        // Compare String com equals, nunca com ==.
        int qtd = 0;
        for (int i=0; i<this.quantidadeVoos; i++)
            if (this.voos[i].getNomePassageiro().equals(nome))
                qtd++;

        // PASSO 3 — TESTA. Menos de 2 voos = não é frequente:
        // nada é modificado, então retorna 0. (Ana tem 2 -> segue.)
        if (qtd < 2)
            return 0;

        // PASSO 4 — APLICA o desconto em cada voo do passageiro.
        //   Ana(4):  4*0.85 = 3.4  -> (int) -> 3
        //   Ana(10): 10*0.85 = 8.5 -> (int) -> 8
        // quantidadeBagagens é int, por isso o (int), que corta a parte quebrada.
        // Lê com o getter, calcula, grava com o setter.
        for (int i=0; i<this.quantidadeVoos; i++)
            if (this.voos[i].getNomePassageiro().equals(nome))
            {
                int atual = this.voos[i].getQuantidadeBagagens();
                int nova  = (int)(atual*0.85);
                this.voos[i].setQuantidadeBagagens (nova);
            }

        // PASSO 5 — RETORNA quantos foram modificados.
        // São exatamente os qtd voos que contamos no passo 2 (aqui, 2).
        return qtd;
    }

    @Override
    public Object clone ()
    {
        GestaoAereaAvancada ret=null;

        try
        {
            ret = new GestaoAereaAvancada (this);
        }
        catch (Exception erro)
        {}

        return ret;
    }
}