using InvoiceManagementSystem.DAL.Entities;

namespace InvoiceManagementSystem.BLL.Models
{
    public class AgingReportItem
    {
        public int InvoiceId { get; set; }
        public string InvoiceNumber { get; set; }
        public decimal OutstandingBalance { get; set; }
        public int DaysOverdue { get; set; }
        public string AgingBucket { get; set; }
    }
}