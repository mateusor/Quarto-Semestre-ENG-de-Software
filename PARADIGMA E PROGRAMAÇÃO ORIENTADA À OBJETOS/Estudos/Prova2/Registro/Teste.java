// ❌ NÃO VAI NA PROVA — teste. Rode: javac *.java && java Teste
public class Teste { interface A{void f() throws Exception;} static boolean lanca(A a){try{a.f();return false;}catch(Exception e){return true;}}
 static void ok(boolean c,String m){System.out.println((c?"OK    ":"FALHA ")+m);}
 public static void main(String[] a) throws Exception {
  RegistroAvancado<String> r=new RegistroAvancado<String>(2);
  for (String s: new String[]{"a","b","a","c","a","d","a","e"}) r.guardeItem(s);
  ok(((Registro)r).elemento.length==8 && r.getQuantidadeDe("a")==4,"dobrou 2->4->8; 'a' aparece 4x");
  RegistroAvancado<String> c=(RegistroAvancado<String>)r.clone();
  ok(c.getClass()==RegistroAvancado.class && c.equals(r) && c.hashCode()==r.hashCode(),"clone preserva a subclasse");
  ok(r.removaRepetidos("a")==3 && r.toString().equals("[a, b, c, d, e]") && ((Registro)r).elemento.length==8,"removeu 3 'a', manteve o 1o e a ordem");
  ok(r.removaRepetidos("b")==0 && r.removaRepetidos("z")==0,"1 ocorrencia ou nenhuma: retorna 0");
  ok(c.getQuantidadeDe("a")==4,"clone nao foi afetado");
  r.removaItem("a"); r.removaItem("c"); ok(r.toString().equals("[b, d, e]") && ((Registro)r).elemento.length==8,"compacta mantendo a ordem (3/8 > 25%)");
  r.removaItem("d"); ok(r.quantidade==2 && ((Registro)r).elemento.length==4,"2/8 = 25%: reduziu para 4");
  r.removaItem("b"); ok(r.quantidade==1 && ((Registro)r).elemento.length==2,"1/4 = 25%: reduziu para 2");
  r.removaItem("e"); ok(r.quantidade==0 && ((Registro)r).elemento.length==2,"nunca menor que o inicial (2)");
  ok(lanca(()->r.removaItem("x")) && lanca(()->r.removaItem(null)) && lanca(()->r.removaRepetidos(null)) && lanca(()->new RegistroAvancado<String>(0)),"excecoes");
  RegistroAvancado<String> g=new RegistroAvancado<String>(1);
  for (int i=0;i<8;i++) g.guardeItem("x"); g.guardeItem("y");
  ok(g.removaRepetidos("x")==7 && g.toString().equals("[x, y]") && ((Registro)g).elemento.length==8,"9 itens em 16: 7 removidos, 2/16 -> reduz 1x para 8");
 }}
