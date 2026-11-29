// ✅ VAI NA PROVA — "PEDE-SE AGORA"

/*
 *                  Escola Politécnica da PUC-Campinas
 *                   Faculdade de Análise de Sistemas
 *                   Curso de Engenharia de Software
 *            Paradigma e Programação Orientada a Objetos
 *         PROVA MESCLADA (Prova antiga de Gestão Aérea + Simulado da P2)
 *
 * RA: ___________ - Nome: ___________________________________________
 *
 * Sabendo que na computação entende-se que um REGISTRO é uma estrutura de dados
 * capaz de armazenar valores na ordem em que foram registrados, permitindo
 * valores repetidos, e que mantém essa ordem cronológica mesmo após remoções.
 *
 * PRIMEIRAMENTE, PEDE-SE:
 * Valendo 2,0 pontos, programe uma interface genérica chamada PadraoDeRegistro
 * com os seguintes métodos:
 * 1. Um método público e não estático chamado guardeItem que, recebendo como
 *    parâmetro um valor, trata de armazená-lo no fim do registro. Caso o vetor
 *    físico esteja cheio, o método deve dobrar o tamanho físico do vetor antes de
 *    realizar a inserção;
 * 2. Um método público e não estático chamado getQuantidadeDe que, recebendo como
 *    parâmetro um valor, percorre todos os valores válidos do vetor e retorna
 *    quantas vezes aquele valor está armazenado no registro;
 * 3. Um método público e não estático chamado removaItem que, recebendo como
 *    parâmetro um valor, remove do registro a primeira ocorrência desse valor. O
 *    método deve compactar o vetor (mover todos os elementos subsequentes para a
 *    esquerda para preencher o espaço vazio), mantendo a ordem cronológica
 *    original e sem deixar posições nulas entre os elementos válidos.
 *
 * SUPONDO IMPLEMENTADA uma classe genérica chamada Registro que implementa a
 * interface genérica PadraoDeRegistro, com os seguintes atributos:
 * 1. Um atributo protegido que é um vetor que guarda elementos do tipo que
 *    parametriza a classe genérica, chamado elemento;
 * 2. Um atributo protegido do tipo int chamado quantidade, inicialmente valendo
 *    0, que indica o número real de valores válidos inseridos no vetor;
 * 3. Um atributo protegido do tipo int chamado capacidadeInicial, que indica o
 *    tamanho para o qual foi inicialmente dimensionado o vetor.
 *
 * Além dos atributos mencionados, SUPONHA TAMBÉM IMPLEMENTADA na classe Registro
 * os seguintes métodos:
 * 1. Um construtor público que recebe o tamanho inicial do vetor, dimensionando-o
 *    de forma apropriada;
 * 2. Os métodos públicos toString, equals, hashCode, clone e construtor de cópia.
 *
 * PEDE-SE AGORA:
 * Implemente uma classe genérica chamada RegistroAvancado que herda da classe
 * genérica Registro sem adicionar nenhum novo atributo.
 * 1. Valendo 2,0 pontos, implemente os construtores necessários, posto que estes
 *    não são herdados;
 * 2. Valendo 3,0 pontos, reimplemente o método removaItem. Além de realizar a
 *    compactação do vetor para eliminar o espaço vazio, caso a quantidade de
 *    valores válidos caia para 25% ou menos da capacidade total física do vetor,
 *    o algoritmo deve reduzir o tamanho do vetor pela metade (garantindo que a
 *    redução nunca deixe o vetor menor do que o tamanho inicial definido no
 *    construtor da classe base);
 * 3. Valendo 3,0 pontos, implemente um método público e não estático chamado
 *    removaRepetidos que recebe como parâmetro um valor. Este método deve varrer
 *    o vetor e identificar se esse mesmo valor está armazenado duas ou mais
 *    vezes. Caso esteja, o algoritmo deve manter apenas a primeira ocorrência
 *    (a mais antiga) e remover todas as demais, compactando o vetor e mantendo a
 *    ordem cronológica dos que restarem; ao final, deve aplicar a mesma regra de
 *    redução do item anterior. O método deve retornar a quantidade de valores que
 *    foram removidos;
 * 4. De acordo com seu julgamento quanto à necessidade e à aplicabilidade,
 *    implemente os métodos toString, equals, hashCode, compareTo e clone, bem
 *    como o construtor de cópia, implicando em até 1,5 ponto extra ou descontado
 *    a cada método feito sem necessidade e aplicabilidade, não feito em caso de
 *    necessidade e aplicabilidade ou feito errado ou fora do padrão ensinado em
 *    caso de necessidade e aplicabilidade.
 *
 * Todos os métodos devem lançar exceções no caso de erro nos parâmetros ou no
 * caso de erro na realização da tarefa que cada um deles se propõe realizar.
 * Podem considerar implementada e usar livremente a classe Clonador.
 *
 * São 80 min de prova; Boa Prova!
 */

public class RegistroAvancado <X> extends Registro<X>   // genérica: <X> na filha E na mãe
{
    // ===================== ITEM 1 (2,0) — CONSTRUTORES =====================
    // Construtores NÃO são herdados. Parâmetros = os do construtor da mãe
    // (só o tamanho), já que não há atributo novo.

    public RegistroAvancado (int tamanho) throws Exception
    {
        super (tamanho); // a mãe valida e dimensiona o vetor
    }

    public RegistroAvancado (RegistroAvancado<X> modelo) throws Exception // construtor de cópia
    {
        super (modelo); // a mãe valida modelo==null e copia o vetor
    }

    // ===================== ITEM 2 (3,0) — removaItem =====================
    @Override
    public void removaItem (X x) throws Exception
    {
        if (x==null) throw new Exception ("Falta o que remover");

        // 1) procura a 1ª ocorrência
        int posicao=-1;
        for (int i=0; i<this.quantidade; i++)
            if (x.equals(this.elemento[i]))
            {
                posicao=i;
                break;
            }

        if (posicao==-1) throw new Exception ("Valor inexistente");

        // 2) compacta: puxa os seguintes uma casa para a esquerda
        for (int i=posicao; i<this.quantidade-1; i++)
            this.elemento[i] = this.elemento[i+1];

        this.quantidade--;
        this.elemento[this.quantidade] = null; // a última posição ficou duplicada

        // 3) regra de redução
        this.reduzaSeNecessario();
    }

    // Método AUXILIAR: usado pelo item 2 e pelo item 3 (não repete código).
    // private: é detalhe interno, quem usa a classe não precisa vê-lo.
    private void reduzaSeNecessario ()
    {
        if (this.quantidade<=this.elemento.length/4 &&
            this.elemento.length/2>=this.capacidadeInicial)
        {
            // new X[...] não compila em Java; por isso (X[])new Object[...]
            X[] novo = (X[])new Object [this.elemento.length/2];

            for (int i=0; i<this.quantidade; i++)
                novo[i] = this.elemento[i];

            this.elemento = novo;
        }
    }

    // ===================== ITEM 3 (3,0) — removaRepetidos =====================
    public int removaRepetidos (X x) throws Exception
    {
        if (x==null) throw new Exception ("Falta o valor");

        // 1) acha a 1ª ocorrência (a que fica)
        int primeira=-1;
        for (int i=0; i<this.quantidade; i++)
            if (x.equals(this.elemento[i]))
            {
                primeira=i;
                break;
            }

        if (primeira==-1) return 0; // não está armazenado: nada a remover

        // 2) varre DE TRÁS PARA FRENTE, removendo as demais ocorrências.
        //    De trás para frente porque, ao compactar, os elementos à direita
        //    andam para a esquerda; assim nenhum fica sem ser verificado.
        int removidos=0;
        for (int i=this.quantidade-1; i>primeira; i--)
            if (x.equals(this.elemento[i]))
            {
                for (int j=i; j<this.quantidade-1; j++)
                    this.elemento[j] = this.elemento[j+1];

                this.quantidade--;
                this.elemento[this.quantidade] = null;
                removidos++;
            }

        // 3) mesma regra de redução do item 2
        this.reduzaSeNecessario();

        return removidos; // 0 se só havia uma ocorrência
    }

    // ===================== ITEM 4 — MÉTODOS CANÔNICOS =====================
    // toString, equals, hashCode: NÃO fazer. Nenhum atributo novo; os da mãe
    //     já cobrem tudo (o equals da mãe usa getClass(), então funciona aqui).
    // compareTo: NÃO fazer. Não há ordem natural entre registros e a classe
    //     não implementa Comparable. Fazer = -1,5.
    // construtor de cópia: SIM (está no item 1, lá em cima).
    // clone: SIM, senão o clone herdado devolveria um Registro.

    @Override
    public Object clone ()
    {
        RegistroAvancado<X> ret=null;

        try
        {
            ret = new RegistroAvancado<X> (this);
        }
        catch (Exception erro)
        {} // this nunca é null

        return ret;
    }
}
