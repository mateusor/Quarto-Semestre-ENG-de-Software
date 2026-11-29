public interface PadraoGestaoFrequente{

    public void registrarVoo (Voo v) throws Exception;

    public double calcularFaturamentoPrevisto () throws Exception;

    public void cancelarVoo (String nome) throws Exception;
}
