using crud_dotnet.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services
builder.Services.AddControllers(); // MVC controllers

// Swagger services
builder.Services.AddEndpointsApiExplorer(); // Required for Swagger
builder.Services.AddSwaggerGen(); // Generates Swagger UI

// Register DbContext
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"))
);

// Optional: Register your repository for DI
builder.Services.AddScoped<EmployeeRepo>();

var app = builder.Build();

// Enable Swagger only in Development
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();        // JSON endpoint
    app.UseSwaggerUI();      // Swagger UI
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();       // Map MVC controllers
app.UseCors(options =>options.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader()); //Allows FE & BE CORS  
app.Run();
