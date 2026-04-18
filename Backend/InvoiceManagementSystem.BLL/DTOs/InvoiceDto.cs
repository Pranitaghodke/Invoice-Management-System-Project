using InvoiceManagementSystem.DAL.Enums;
namespace InvoiceManagementSystem.BLL.DTOs;
public class InvoiceDto
{
    public int InvoiceId { get; set; }
    public string InvoiceNumber { get; set; }
    public decimal GrandTotal { get; set; }
    public decimal OutstandingBalance { get; set; }
    public InvoiceStatus Status { get; set; }
}