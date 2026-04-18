# Build stage
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

# Copy entire solution
COPY . .

# Restore using solution file
RUN dotnet restore InvoiceManagementSystem.sln

# Publish API project
RUN dotnet publish Backend/InvoiceManagementSystem.API/InvoiceManagementSystem.API.csproj -c Release -o /app/publish

# Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app

COPY --from=build /app/publish .

EXPOSE 5000

ENTRYPOINT ["dotnet", "InvoiceManagementSystem.API.dll"]