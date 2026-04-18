public class AddInvoiceLineItemCommand
{
    public int InvoiceId { get; set; }

    public string Description { get; set; }

    public decimal Quantity { get; set; }      //  ADD THIS

    public decimal UnitPrice { get; set; }     //  ADD THIS
}