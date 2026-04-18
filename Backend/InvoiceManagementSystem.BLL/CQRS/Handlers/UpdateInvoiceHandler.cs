using InvoiceManagementSystem.DAL.Data;
using InvoiceManagementSystem.DAL.Enums;
using InvoiceManagementSystem.BLL.CQRS.Commands;

namespace InvoiceManagementSystem.BLL.CQRS.Handlers
{
    public class UpdateInvoiceHandler
    {
        private readonly ApplicationDbContext _context;

        public UpdateInvoiceHandler(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task Handle(UpdateInvoiceCommand command)
        {
            var invoice = await _context.Invoices.FindAsync(command.InvoiceId);

            if (invoice == null)
                throw new Exception("Invoice not found");

            //  VALIDATION: Prevent update if Paid
            if (invoice.Status == InvoiceStatus.Paid)
                throw new Exception("Cannot modify paid invoice");

            //  VALIDATION: DueDate
            if (command.DueDate <= command.InvoiceDate)
                throw new Exception("Due date must be greater than invoice date");

            //  VALIDATION: Tax & Discount
            if (command.Tax < 0)
                throw new Exception("Tax cannot be negative");

            if (command.Discount < 0)
                throw new Exception("Discount cannot be negative");

            //  UPDATE VALUES
            invoice.CustomerId = command.CustomerId;
            invoice.InvoiceDate = command.InvoiceDate;
            invoice.DueDate = command.DueDate;
            invoice.SubTotal = command.SubTotal;
            invoice.Tax = command.Tax;
            invoice.Discount = command.Discount;

            //  RECALCULATE
            invoice.GrandTotal = invoice.SubTotal + invoice.Tax - invoice.Discount;

            await _context.SaveChangesAsync();
        }
    }
}