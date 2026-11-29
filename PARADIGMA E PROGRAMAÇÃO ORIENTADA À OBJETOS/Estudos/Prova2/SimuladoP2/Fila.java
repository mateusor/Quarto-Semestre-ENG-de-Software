// ESTA CLASSE O ENUNCIADO MANDA "SUPOR IMPLEMENTADA" — NÃO PRECISA ESCREVER NA PROVA.
// Está aqui só para o código compilar e dar para testar.
public class Fila <X> implements PadraoDeFila<X>
{
    protected X[]       elemento;
    protected int       ultimo=-1;
    protected int       tamanhoInicial;
    protected Clonador<X> clonador = new Clonador<X>();

    public Fila (int tamanho) throws Exception
    {
        if (tamanho<=0) throw new Exception ("Tamanho invalido");
        this.elemento       = (X[])new Object[tamanho];
        this.tamanhoInicial = tamanho;
    }

    private void redimensioneSe (int novoTamanho)
    {
        X[] novo = (X[])new Object[novoTamanho];
        for (int i=0; i<=this.ultimo; i++) novo[i]=this.elemento[i];
        this.elemento=novo;
    }

    public void guardeItem (X x) throws Exception
    {
        if (x==null) throw new Exception ("Falta o que guardar");
        if (this.ultimo+1==this.elemento.length) this.redimensioneSe(2*this.elemento.length);
        this.ultimo++;
        if (x instanceof Cloneable) this.elemento[this.ultimo]=this.clonador.clone(x);
        else                        this.elemento[this.ultimo]=x;
    }

    public X getItem () throws Exception
    {
        if (this.ultimo==-1) throw new Exception ("Nada a recuperar");
        if (this.elemento[0] instanceof Cloneable) return this.clonador.clone(this.elemento[0]);
        return this.elemento[0];
    }

    public void removaItem () throws Exception
    {
        if (this.ultimo==-1) throw new Exception ("Nada a remover");
        for (int i=0; i<this.ultimo; i++) this.elemento[i]=this.elemento[i+1]; // FIFO: desloca p/ esquerda
        this.elemento[this.ultimo]=null;
        this.ultimo--;
        if (this.elemento.length>this.tamanhoInicial &&
            this.ultimo+1<=this.elemento.length/4 &&
            this.elemento.length/2>=this.tamanhoInicial)
            this.redimensioneSe(this.elemento.length/2);
    }

    @Override public String toString () { return (this.ultimo+1)+" elemento(s)"+(this.ultimo!=-1?", sendo o primeiro "+this.elemento[0]:""); }

    @Override
    public boolean equals (Object obj)
    {
        if (obj==this) return true;
        if (obj==null) return false;
        if (obj.getClass()!=this.getClass()) return false;
        Fila<X> fil=(Fila<X>)obj;
        if (this.ultimo!=fil.ultimo) return false;
        for (int i=0; i<=this.ultimo; i++) if (!this.elemento[i].equals(fil.elemento[i])) return false;
        return true;
    }

    @Override
    public int hashCode ()
    {
        int ret=666;
        ret=ret*7+((Integer)this.ultimo).hashCode();
        for (int i=0; i<=this.ultimo; i++) ret=ret*7+this.elemento[i].hashCode();
        if (ret<0) ret=-ret;
        return ret;
    }

    public Fila (Fila<X> modelo) throws Exception
    {
        if (modelo==null) throw new Exception ("Modelo ausente");
        this.ultimo=modelo.ultimo;
        this.tamanhoInicial=modelo.tamanhoInicial;
        this.clonador=modelo.clonador;
        this.elemento=(X[])new Object[modelo.elemento.length];
        for (int i=0; i<=modelo.ultimo; i++) this.elemento[i]=modelo.elemento[i];
    }

    @Override
    public Object clone ()
    {
        Fila<X> ret=null;
        try { ret=new Fila<X>(this); } catch (Exception erro) {}
        return ret;
    }
}
