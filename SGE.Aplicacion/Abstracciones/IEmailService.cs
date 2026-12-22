namespace SGE.Aplicacion.Abstracciones;

public interface IEmailService
{
    Task EnviarEmail(string asunto, string mensaje);
}