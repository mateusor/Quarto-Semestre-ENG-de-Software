public interface PadraoAlugueis {

    public void registrarAluguel(Aluguel objeto)throws Exception;

    public double calcularReceitaPrevista () throws Exception;

    public void cancelarAluguel(String nomeCliente) throws Exception;
}