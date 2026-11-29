public interface PadraoPedidos{

    public void registrarPedido (Pedido objeto) throws Exception;

    public double calcularTotalPrevisto() throws Exception;

    public void cancelarPedido(String nomeCliente) throws Exception;
}