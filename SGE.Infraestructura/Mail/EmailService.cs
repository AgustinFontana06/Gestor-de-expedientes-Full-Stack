namespace SGE.Infraestructura.Mail;
using MailKit.Net.Smtp;
using MailKit.Security;
using MimeKit;
using MailKit;
using Microsoft.Extensions.Configuration;
using SGE.Aplicacion.Abstracciones;

public class EmailService : IEmailService
{
    private readonly IConfiguration _configuration;

    public EmailService(IConfiguration configuration)
    {
        _configuration = configuration;
    }
    public async Task EnviarEmail(string asunto, string mensaje)
    {
         var remitente = _configuration["Email:Remitente"]
            ?? throw new InvalidOperationException("No se configuró Email:Remitente.");

        var destinatario = _configuration["Email:Destinatario"]
            ?? throw new InvalidOperationException("No se configuró Email:Destinatario.");

        var usuario = _configuration["Email:Usuario"] ?? remitente;
        var password = _configuration["Email:Password"]
            ?? throw new InvalidOperationException("No se configuró Email:Password.");

        var host = _configuration["Email:Host"]
            ?? throw new InvalidOperationException("No se configuró Email:Host.");

        var puerto = int.Parse(
            _configuration["Email:Puerto"] ?? "587");

        var email = new MimeMessage();
        email.From.Add(MailboxAddress.Parse(remitente));
        email.To.Add(MailboxAddress.Parse(destinatario));
        email.Subject = asunto;
        email.Body = new TextPart("plain")
        {
            Text = mensaje
        };

        using var smtp = new SmtpClient();

        await smtp.ConnectAsync(host, puerto, SecureSocketOptions.StartTls);
        await smtp.AuthenticateAsync(usuario, password);
        await smtp.SendAsync(new SendRequest(email));
        await smtp.DisconnectAsync(true);
    }
}