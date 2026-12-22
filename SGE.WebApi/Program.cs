using SGE.Aplicacion.Abstracciones;
using SGE.Infraestructura.Extensiones;
using SGE.Aplicacion.Extensiones;
using SGE.WebApi;
using SGE.WebApi.Excepciones;
using SGE.WebApi.Endpoints;
using SGE.Aplicacion.Excepciones;
using SGE.Dominio.Excepciones;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using SGE.Infraestructura.Datos;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

//se agrega CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("PermitirReact", policy =>
    {
        policy.WithOrigins("http://localhost:5173", "http://localhost:3000").AllowAnyHeader().AllowAnyMethod();
    });
});

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddOpenApi();
builder.Services.ConfigureHttpJsonOptions(options =>
{
    options.SerializerOptions.Converters.Add(new System.Text.Json.Serialization.JsonStringEnumConverter());
});

//agrego el formato de excepciones globales
builder.Services.AddProblemDetails();
builder.Services.AddExceptionHandler<ManejadorDeExcepcionesGlobales>();

builder.Services.AddAplicacion(builder.Configuration);
builder.Services.AddInfraestructura(builder.Configuration);
builder.Services.AddScoped<ITokenProvider, JwtTokenProvider>();

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
 .AddJwtBearer(opciones =>
 opciones.TokenValidationParameters = new TokenValidationParameters
 {
     ValidateIssuer = true,
     ValidateAudience = true,
     ValidateLifetime = true,
     ValidateIssuerSigningKey = true,
     ValidIssuer = builder.Configuration["Jwt:Issuer"],
     ValidAudience = builder.Configuration["Jwt:Audience"],
     IssuerSigningKey = new SymmetricSecurityKey(
         Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]!))
 });

builder.Services.AddAuthorization();

var app = builder.Build();

app.UseCors("PermitirReact");

app.UseExceptionHandler();

//inicializamos base de datos:
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<SgeContext>();
    SgeSqlite.Inicializar(context);
}


app.UseAuthentication();
app.UseAuthorization();

app.MapOpenApi();
app.MapScalarApiReference();

app.MapUsuariosEndpoints();
app.MapExpedientesEndpoints();
app.MapTramitesEndpoints();
app.MapEstadisticasEndpoints();
app.MapOpinionesEndpoints();

app.MapGet("/", () => "¡La API está funcionando correctamente!");

app.Run();