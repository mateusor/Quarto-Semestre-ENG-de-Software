public class Main
{
    public static void main (String[] args) throws Exception
    {
        FilaConsultavel<Integer> f = new FilaConsultavel<Integer>(2);
        System.out.println("vazia? "+f.isVazia()+" | qtd="+f.getQuantidade());
        f.guardeItem(10); f.guardeItem(20);
        System.out.println("cheia? "+f.isCheia()+" | tam vetor="+((Fila)f).elemento.length);
        f.guardeItem(30); // dobra
        System.out.println("apos 3: qtd="+f.getQuantidade()+" tam vetor="+((Fila)f).elemento.length+" primeiro="+f.getItem());
        FilaConsultavel<Integer> c = (FilaConsultavel<Integer>)f.clone();
        System.out.println("clone e da classe "+c.getClass().getName()+", equals="+c.equals(f)+", mesmo hash="+(c.hashCode()==f.hashCode()));
        f.removaItem();
        System.out.println("apos remover: primeiro="+f.getItem()+" | clone continua com primeiro="+c.getItem());
        f.removaItem(); f.removaItem();
        System.out.println("vazia? "+f.isVazia()+" tam vetor="+((Fila)f).elemento.length);
        try { f.removaItem(); } catch (Exception e) { System.out.println("excecao ok: "+e.getMessage()); }
        System.out.println("Fila vs FilaConsultavel equals: "+new Fila<Integer>(2).equals(new FilaConsultavel<Integer>(2)));
    }
}
