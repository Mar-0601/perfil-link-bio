# Perfil Link in Bio

Aplicación web desarrollada con **Angular y Tailwind CSS** que presenta un perfil personal al estilo «Link in Bio». Permite mostrar información personal, enlaces a diferentes plataformas y un proyecto destacado desde una interfaz sencilla, moderna y adaptable.

## Características

- Perfil personal con fotografía, nombre, usuario y biografía.
- Lista de seis enlaces generados dinámicamente.
- Iconos de redes sociales.
- Tarjeta de presentación de un proyecto destacado.
- Alternancia entre modo claro y modo oscuro.
- Preferencia de tema guardada en `localStorage`.
- Diseño responsive y centrado, adaptado a móviles, tablets y ordenadores.

## Tecnologías utilizadas

- **Angular:** desarrollo de la aplicación mediante componentes standalone.
- **TypeScript:** lógica y gestión de datos.
- **Tailwind CSS:** estilos y diseño responsive.
- **HTML5:** estructura de la interfaz.
- **localStorage:** almacenamiento de la preferencia del tema.
- **Git y GitHub:** control de versiones y alojamiento del código.

## Estructura de componentes

La aplicación está organizada en los siguientes componentes:

| Componente | Función |
|---|---|
| `Perfil` | Muestra la información personal y las redes sociales. |
| `ListaEnlaces` | Genera dinámicamente la lista de enlaces. |
| `BotonEnlace` | Representa cada botón de enlace. |
| `Destacado` | Muestra la tarjeta del último proyecto. |
| `App` | Componente principal que integra la aplicación y gestiona el tema. |

Se utilizan las directivas de control de flujo `@for` y los inputs `input()` de Angular para reutilizar componentes y transmitir información entre ellos.

## Instalación y ejecución

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/Mar-0601/perfil-link-bio.git
   ```

2. Entrar en la carpeta del proyecto:

   ```bash
   cd perfil-link-bio
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Iniciar el servidor de desarrollo:

   ```bash
   ng serve
   ```

5. Abrir en el navegador:

   ```text
   http://localhost:4200/
   ```

## Capturas de pantalla

Añadir aquí capturas de la aplicación en sus diferentes versiones:

- Vista en ordenador.
- Vista en tablet.
- Vista en móvil.
- Modo oscuro.

## Autora

Proyecto realizado como actividad práctica del ciclo formativo de **Desarrollo de Aplicaciones Web (DAW)**.

---

**Proyecto educativo – Angular + Tailwind CSS**
