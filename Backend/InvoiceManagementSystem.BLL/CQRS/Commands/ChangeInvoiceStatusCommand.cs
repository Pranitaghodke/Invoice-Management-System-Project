using InvoiceManagementSystem.DAL.Enums;

public class ChangeInvoiceStatusCommand
{
    public int InvoiceId { get; set; }
    public InvoiceStatus Status { get; set; }
}