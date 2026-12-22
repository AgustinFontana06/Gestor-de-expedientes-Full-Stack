namespace SGE.Aplicacion.Mail;
using SGE.Aplicacion.Abstracciones;
public class EnviarOpinionUseCase
{
    private readonly IEmailService emailService;
    public EnviarOpinionUseCase(IEmailService EmailService)
    {
        emailService = EmailService;
    }

    public async Task Ejecutar(string asunto, string mensaje)
    {
        await emailService.EnviarEmail(asunto, mensaje);
    }
}