// ❌ NÃO VAI NA PROVA — o enunciado manda supor a classe Registro pronta.
public class Registro <X> implements PadraoDeRegistro<X>, Cloneable
{
    protected X[] elemento;
    protected int quantidade=0;
    protected int capacidadeInicial;

    public Registro (int tamanho) throws Exception
    {
        if (tamanho<=0) throw new Exception ("Tamanho invalido");
        this.elemento=(X[])new Object[tamanho];
        this.capacidadeInicial=tamanho;
    }

    public void guardeItem (X x) throws Exception
    {
        if (x==null) throw new Exception ("Falta o que guardar");
        if (this.quantidade==this.elemento.length)
        {
            X[] novo=(X[])new Object[2*this.elemento.length];
            for (int i=0; i<this.quantidade; i++) novo[i]=this.elemento[i];
            this.elemento=novo;
        }
        if (x instanceof Cloneable) this.elemento[this.quantidade]=new Clonador<X>().clone(x);
        else                        this.elemento[this.quantidade]=x;
        this.quantidade++;
    }

    public int getQuantidadeDe (X x) throws Exception
    {
        if (x==null) throw new Exception ("Falta o que procurar");
        int qtd=0;
        for (int i=0; i<this.quantidade; i++) if (x.equals(this.elemento[i])) qtd++;
        return qtd;
    }

    public void removaItem (X x) throws Exception
    {
        if (x==null) throw new Exception ("Falta o que remover");
        int pos=-1;
        for (int i=0; i<this.quantidade; i++) if (x.equals(this.elemento[i])) { pos=i; break; }
        if (pos==-1) throw new Exception ("Valor inexistente");
        for (int i=pos; i<this.quantidade-1; i++) this.elemento[i]=this.elemento[i+1];
        this.quantidade--;
        this.elemento[this.quantidade]=null;
    }

    @Override public String toString () { String r="["; for (int i=0;i<this.quantidade;i++) r+=(i>0?", ":"")+this.elemento[i]; return r+"]"; }

    @Override
    public boolean equals (Object obj)
    {
        if (obj==this) return true;
        if (obj==null) return false;
        if (obj.getClass()!=this.getClass()) return false;
        Registro<X> reg=(Registro<X>)obj;
        if (this.quantidade!=reg.quantidade) return false;
        for (int i=0;i<this.quantidade;i++) if (!this.elemento[i].equals(reg.elemento[i])) return false;
        return true;
    }

    @Override
    public int hashCode ()
    {
        int ret=666;
        ret=ret*7+((Integer)this.quantidade).hashCode();
        for (int i=0;i<this.quantidade;i++) ret=ret*7+this.elemento[i].hashCode();
        if (ret<0) ret=-ret;
        return ret;
    }

    public Registro (Registro<X> modelo) throws Exception
    {
        if (modelo==null) throw new Exception ("Modelo ausente");
        this.quantidade=modelo.quantidade;
        this.capacidadeInicial=modelo.capacidadeInicial;
        this.elemento=(X[])new Object[modelo.elemento.length];
        for (int i=0;i<modelo.quantidade;i++) this.elemento[i]=modelo.elemento[i];
    }

    @Override
    public Object clone ()
    {
        Registro<X> ret=null;
        try { ret=new Registro<X>(this); } catch (Exception erro) {}
        return ret;
    }
}
