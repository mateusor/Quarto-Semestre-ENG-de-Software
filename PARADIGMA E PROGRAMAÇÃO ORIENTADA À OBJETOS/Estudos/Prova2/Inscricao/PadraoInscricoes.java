public interface PadraoInscricoes{

    public void registrarInscricao (Inscricao objeto) throws Exception;

    public double calcularArrecadacaoPrevista () throws Exception;

    public void cancelarInscricao(String nomeParticipante) throws Exception;
}