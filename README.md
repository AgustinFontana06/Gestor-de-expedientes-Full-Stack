# SGE — Sistema de Gestión de Expedientes
## TP2 — Guía de prueba de endpoints desde Scalar

---
proyecto completo de la facultad sobre un gestor de expedientes utilizando arquitectura limpia (arquitectura por capas) garantizando un bajo acoplamiento entre dependencias y fuerte cohesion para cada funcionalidad, con servicio de API REST para levantar una api, el proyecto esta dividido en las siguientes capas:

### Dominio: 
se realizo la definicion de clases, constructores (tanto los publicos como los privados utilizados para los objetos ORM) y value objects

### Aplicacion: 
se definen las abstracciones (interfaces) de los repositorios que seran implementados en la capa de infraestructura, ya que en esta capa se define el QUE SE HACE, y no el COMO SE HACE, Tambien se definen los respectivos use cases para cada accion que realiza cada objeto, enviando los datos correspondientes mediante DTOs implementados como clases request y response. Ademas se creo una clase de extension especificamente para agregar un scoped a cada use case (esta clase sera implementado por WebApi)

### Infraestructura: 
se definen como los datos seran persistidos, en este caso usamos una base de datos de SQLite donde la manipulamos con EF (en algunos casos utilizamos DB Browser), hicimos uso del metodo EnsureCreated() para que al inicializar la base de datos, ya se carguen algunas tablas con tuplas incluidas, y Tambien usamos el metodo OnModelCreating para establecer las relaciones entre tablas y las distintas configuraciones necesarias (como por ejemplo, para los value objects), Tambien creamos una clase llamada UnidadDeTrabajo para que persista los cambios acumulados en un solo llamado para asi evitar multiples y constantes interacciones con la base de datos. Ademas implementamos un metodo de extension al igual que en la anterior capa para agregar un ciclo de vida scoped a cada repositorio

### WebApi: 
se definen los endpoints correspondientes a cada objeto para que puedan llamar a sus respectivos use cases, agregamos un manejador global de excepciones para determinar que tipo de excepcion representa cada error, Tambien configuramos un token JWT usando SHA256 para encriptar los ids de los usuarios, en el program.cs creamos un objeto builder para que vaya agregando los servicios correspondientes llamando a los metodos de extension previamente dichos

### Frontend: 
utilizamos react para crear una interfaz atractiva y simple para el usuario, donde utilizamos una carpeta pages para cada pagina creada, y usamos una carpeta services para crear las llamadas a los endpoints que realizara el frontend cuando deba interactuar con algun dato

## Tecnologias usadas:

**Backend:**
. C# y .NET 10, con ASP.NET Core Minimal APIs
. Entity Framework Core 10 y SQLite
. Autenticacion JWT (JwtBearer, SHA256)
. MailKit y MimeKit para el servicio de correo electronico mediante SMTP
. OpenAPI y Scalar para documentar y probar la API

**Frontend:**
. JavaScript, JSX, HTML y CSS
. React 19, React Router 7 y Vite 8
. Fetch API, jwt-decode y localStorage
. Oxlint 

**conceptos aplicados:**
. Arquitectura limpia
. Inversion de dependencias
. Inyeccion de dependencias
. Casos de uso
. Repositorios y Unidad de trabajo
. DTOs (Request, Response)
. Autenticación y autorización por permisos
. Manejo global de excepciones
. LINQ 
. CORS


## Cómo ejecutarlo

Requisitos: SDK de .NET 10 y Node.js 20.19+ o 22.12+.

### Backend
```bash
cd SGE.WebApi
dotnet run
```
La documentación interactiva queda en http://localhost:5049/scalar

Para que funcione el envío de opiniones por correo, configurá la contraseña SMTP (desde `SGE.WebApi`):
```bash
dotnet user-secrets set "Email:Password" "tu-contraseña-de-aplicación"
```

### Frontend
En otra terminal, desde la raíz del proyecto:
```bash
npm install
cd sge-frontend
npm install
npm run dev
```
La aplicación queda en http://localhost:5173

## Usuarios de prueba
Se crean al generar la base de datos por primera vez.

| Email | Contraseña | Permisos |
|---|---|---|
| admin@sge.com | admin123 | Administrador |
| juan@sge.com | juan123 | Todos los permisos, sin ser administrador |
| maria@sge.com | maria123 | Solo lectura |

