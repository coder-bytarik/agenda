using Microsoft.EntityFrameworkCore;
using AgendaApp.Data;

var builder = WebApplication.CreateBuilder(args);

// 1. Controller'ları ekle
builder.Services.AddControllers();

// 2. Swagger servislerini ekle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// 3. Veritabanı bağlantısı
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

// --- YENİ EKLENEN KISIM: CORS (İzinler) ---
builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactIzin", policy =>
    {
        policy.AllowAnyOrigin()  // Her yerden gelen isteği kabul et (Geliştirme için)
              .AllowAnyMethod()  // GET, POST, PUT, DELETE hepsine izin ver
              .AllowAnyHeader(); // Tüm başlıklara izin ver
    });
});
// -------------------------------------------

var app = builder.Build();

// Swagger ekranı (Geliştirme modunda)
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// app.UseHttpsRedirection(); // Bunu kapalı tutmaya devam edelim

app.UseAuthorization();

// --- YENİ EKLENEN KISIM: İzni Devreye Sok ---
// DİKKAT: Bu satır MapControllers'dan ÖNCE olmalı!
app.UseCors("ReactIzin");
// -------------------------------------------

app.MapControllers();

app.Run();