using InvoiceManagementSystem.DAL.Data;
using InvoiceManagementSystem.DAL.Entities;
using InvoiceManagementSystem.BLL.CQRS.Commands;

namespace InvoiceManagementSystem.BLL.CQRS.Handlers
{
    public class AddInvoiceLineItemHandler
    {
        private readonly ApplicationDbContext _context;

        public AddInvoiceLineItemHandler(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task Handle(AddInvoiceLineItemCommand command)
        {
            var item = new InvoiceLineItem
            {
                InvoiceId = command.InvoiceId,
                Description = command.Description,
                Quantity = command.Quantity,
                UnitPrice = command.UnitPrice,
                LineTotal = command.Quantity * command.UnitPrice
            };

            _context.InvoiceLineItems.Add(item);

            var invoice = await _context.Invoices.FindAsync(command.InvoiceId);

            if (invoice == null)
                throw new Exception("Invoice not found");

            invoice.SubTotal += item.LineTotal;
            invoice.GrandTotal = invoice.SubTotal + invoice.Tax - invoice.Discount;

            await _context.SaveChangesAsync();
        }
    }
}