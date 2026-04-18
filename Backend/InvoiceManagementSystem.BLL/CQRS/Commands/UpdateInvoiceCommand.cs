using System;

namespace InvoiceManagementSystem.BLL.CQRS.Commands
{
    public class UpdateInvoiceCommand
    {
        public int InvoiceId { get; set; }

        public int CustomerId { get; set; }

        public DateTime InvoiceDate { get; set; }

        public DateTime DueDate { get; set; }

        public decimal SubTotal { get; set; }

        public decimal Tax { get; set; }

        public decimal Discount { get; set; }
    }
}