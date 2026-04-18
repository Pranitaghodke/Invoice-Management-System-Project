using InvoiceManagementSystem.DAL.Repositories;
using InvoiceManagementSystem.DAL.Entities;
using InvoiceManagementSystem.DAL.Enums;
using InvoiceManagementSystem.DAL.Data;
using Microsoft.EntityFrameworkCore;

namespace InvoiceManagementSystem.BLL.CQRS.Commands
{
    public class CreateInvoiceHandler
    {
        private readonly IInvoiceRepository _repository;
        private readonly InvoiceAnalyticsService _analyticsService;

        private readonly ApplicationDbContext _context;
        public CreateInvoiceHandler(IInvoiceRepository repository, InvoiceAnalyticsService analyticsService, ApplicationDbContext context)
{
    _repository = repository;
    _analyticsService = analyticsService;
    _context = context;
}
        public async Task<Invoice> Handle(CreateInvoiceCommand command)
        {
            var invoice = command.Invoice;

            //  1. Generate Invoice Number (FORMAT: INV-YYYY-0001)
            var lastInvoice = await _repository.GetLastInvoiceAsync();
            int nextNumber = 1;

            if (lastInvoice != null && !string.IsNullOrEmpty(lastInvoice.InvoiceNumber))
            {
                var parts = lastInvoice.InvoiceNumber.Split('-');
                if (parts.Length == 3 && int.TryParse(parts[2], out int lastNumber))
                {
                    nextNumber = lastNumber + 1;
                }
            }

            invoice.InvoiceNumber = $"INV-{DateTime.Now.Year}-{nextNumber:D4}";

            var exists = await _repository.InvoiceNumberExists(invoice.InvoiceNumber);
            if (exists)
            throw new Exception("Invoice number already exists");

            //  2. Set Default Fields
            invoice.Status = InvoiceStatus.Draft;
            invoice.CreatedDate = DateTime.Now;

            //  3. Calculate GrandTotal
            var total = invoice.SubTotal + invoice.Tax - invoice.Discount;

invoice.GrandTotal = total < 0 ? 0 : total;

            //  4. OutstandingBalance (initially full amount)
           var totalPayments = invoice.Payments?.Sum(p => p.PaymentAmount) ?? 0;

invoice.OutstandingBalance = invoice.GrandTotal - totalPayments;
          //  return await _repository.CreateAsync(invoice);
//           var createdInvoice = await _repository.CreateAsync(invoice);

// //  CLEAR CACHE HERE
// await _analyticsService.ClearCache();

// return createdInvoice;



using var transaction = await _context.Database.BeginTransactionAsync();

try
{
    // 1. Add invoice
    _context.Invoices.Add(invoice);

    // 2. Add line items (if any)
    if (invoice.LineItems != null)
    {
        foreach (var item in invoice.LineItems)
        {
            _context.InvoiceLineItems.Add(item);
        }
    }

    await _context.SaveChangesAsync();

    // 3. Commit transaction
    await transaction.CommitAsync();

    // 4. Clear cache
    await _analyticsService.ClearCache();

    return invoice;
}
catch
{
    await transaction.RollbackAsync();
    throw;
}
        }
    }
}