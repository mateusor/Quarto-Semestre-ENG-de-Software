// ✅ VAI NA PROVA — "PEDE-SE AGORA"
// Diferença para a prova do Voo: AQUI A SUBCLASSE TEM ATRIBUTOS NOVOS.
// Consequência: construtor = super PRIMEIRO, depois os atributos novos;
// e toString, equals, hashCode, clone e construtor de cópia são TODOS necessários.

public class ListaNomeada <X> extends Lista<X>   // <X> na filha E na mãe
{
    // atributos novos: PRIVATE (o enunciado diz "atributo privado").
    // private = só esta classe enxerga; a Lista (mãe) NÃO acessa, e quem usa a
    // classe só chega neles pelos getters e setters. Dentro da própria
    // ListaNomeada (inclusive em equals e no construtor de cópia, com
    // lis.nome / modelo.nome) o acesso direto é PERMITIDO: private é por classe.
    private String nome;
    private int    limite;

    // ===================== ITEM 1 (2,0) — CONSTRUTOR, GETTERS E SETTERS =====================
    // Parâmetros = os da mãe (capacidadeInicial) + um para cada atributo novo.
    public ListaNomeada (int capacidadeInicial, String nome, int limite) throws Exception
    {
        super (capacidadeInicial);   // 1º SEMPRE o super (a mãe valida a capacidade e cria o vetor)

        // VALIDAÇÃO dos atributos novos, DEPOIS do super
        if (nome==null || nome.trim().equals(""))   // null ANTES do trim
            throw new Exception ("Nome invalido");

        if (limite<=0)                               // aqui quantidade ainda é 0
            throw new Exception ("Limite invalido");

        // só guarda depois de validar tudo
        this.nome   = nome;
        this.limite = limite;
    }

    public String getNome ()
    {
        return this.nome;
    }

    public int getLimite ()
    {
        return this.limite;
    }

    public void setNome (String nome) throws Exception
    {
        if (nome==null || nome.trim().equals(""))   // null ANTES do trim
            throw new Exception ("Nome invalido");

        this.nome = nome;
    }

    public void setLimite (int limite) throws Exception
    {
        if (limite<=0 || limite<this.quantidade)    // no construtor quantidade é 0
            throw new Exception ("Limite invalido");

        this.limite = limite;
    }

    // ===================== ITEM 2 (1,5) — guardeItem =====================
    // Testa o limite ANTES de mexer em qualquer coisa, depois deixa a mãe guardar
    // (ela valida null, dobra o vetor e clona se for Cloneable).
    @Override
    public void guardeItem (X x) throws Exception
    {
        if (this.quantidade>=this.limite)
            throw new Exception ("Limite atingido");

        super.guardeItem (x);
    }

    // ===================== ITEM 3 (2,5) — removaItem =====================
    // Receita: super -> if -> new -> for -> troca
    @Override
    public void removaItem (X x) throws Exception
    {
        super.removaItem (x);   // a mãe valida, acha a 1ª ocorrência (exceção se não houver),
                                // compacta e diminui quantidade

        if (this.quantidade <= this.elemento.length*0.25 &&
            this.elemento.length/2 >= this.capacidadeInicial)
        {
            X[] novo = (X[])new Object [this.elemento.length/2];   // new X[...] não compila

            for (int i=0; i<this.quantidade; i++)
                novo[i] = this.elemento[i];

            this.elemento = novo;
        }
    }

    // ===================== ITEM 4 (2,0 + ±1,5) — MÉTODOS CANÔNICOS =====================
    // Atributos novos => toString, equals, hashCode, construtor de cópia e clone: SIM.
    // compareTo: NÃO (não há ordem pedida entre listas; fazer = -1,5).

    @Override
    public String toString ()
    {
        return this.nome + " (limite " + this.limite + "): " + super.toString();
    }

    @Override
    public boolean equals (Object obj)
    {
        if (!super.equals(obj)) return false;   // já testa this, null, getClass e os elementos

        ListaNomeada<X> lis = (ListaNomeada<X>)obj;

        if (!this.nome.equals(lis.nome)) return false;   // String: equals
        if (this.limite!=lis.limite)     return false;   // int: !=

        return true;
    }

    @Override
    public int hashCode ()
    {
        int ret = super.hashCode();

        ret = 7*ret + this.nome.hashCode();
        ret = 7*ret + ((Integer)this.limite).hashCode();

        if (ret<0) ret=-ret;
        return ret;
    }

    public ListaNomeada (ListaNomeada<X> modelo) throws Exception
    {
        super (modelo);                 // 1º o super (a mãe valida null e copia o vetor)

        this.nome   = modelo.nome;      // depois os atributos novos
        this.limite = modelo.limite;
    }

    @Override
    public Object clone ()
    {
        ListaNomeada<X> ret=null;

        try
        {
            ret = new ListaNomeada<X> (this);
        }
        catch (Exception erro)
        {}

        return ret;
    }
}