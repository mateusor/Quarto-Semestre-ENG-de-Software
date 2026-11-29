// QUESTÃO 1 — a interface só DECLARA os métodos (não tem corpo).
// O "dobrar/reduzir o vetor" descrito no enunciado é responsabilidade
// de quem implementar (a classe Fila), não da interface.

public interface PadraoDeFila <X>{

    public void guardeItem (X a) throws Exception;
    public X getItem () throws Exception;
    public void removaItem() throws Exception;
}