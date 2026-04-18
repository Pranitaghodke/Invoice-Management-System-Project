using Microsoft.EntityFrameworkCore;
using InvoiceManagementSystem.BLL.DTOs;
using InvoiceManagementSystem.DAL.Data;

public class GetAllInvoicesHandler
{
    private readonly ApplicationDbContext _context;

    public GetAllInvoicesHandler(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<List<InvoiceDto>> Handle(GetAllInvoicesQuery query)
    {
        return await _context.Invoices
            .AsNoTracking()   //  REQUIRED
            .Skip((query.PageNumber - 1) * query.PageSize)
            .Take(query.PageSize)
            .Select(i => new InvoiceDto
            {
                InvoiceId = i.InvoiceId,
                InvoiceNumber = i.InvoiceNumber,
                GrandTotal = i.GrandTotal,
                OutstandingBalance = i.OutstandingBalance,
                Status = i.Status
            })
            .ToListAsync();
    }
}