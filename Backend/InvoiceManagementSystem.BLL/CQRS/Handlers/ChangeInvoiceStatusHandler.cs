using InvoiceManagementSystem.DAL.Data;
using InvoiceManagementSystem.DAL.Enums;

public class ChangeInvoiceStatusHandler
{
    private readonly ApplicationDbContext _context;

    public ChangeInvoiceStatusHandler(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task Handle(ChangeInvoiceStatusCommand command)
    {
        var invoice = await _context.Invoices.FindAsync(command.InvoiceId);

        if (invoice == null)
            throw new Exception("Invoice not found");

        invoice.Status = command.Status;

        await _context.SaveChangesAsync();
    }
}