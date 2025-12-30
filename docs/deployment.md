# Despliegue de la Aplicación

Esta es una guía paso a paso para desplegar tu aplicación Next.js en un servidor de producción.

## 1. Requisitos Previos

Antes de empezar, asegúrate de tener lo siguiente:

-   **Node.js y npm:** Debes tener Node.js (versión 18 o superior) y npm instalados en tu máquina local. Puedes descargarlos desde [nodejs.org](https://nodejs.org/).
-   **Código Fuente:** El código completo de tu aplicación.
-   **Un Proveedor de Hosting:** Necesitarás una cuenta en un proveedor de hosting que soporte aplicaciones Node.js/Next.js. Algunas opciones populares y recomendadas son:
    -   [Vercel](https://vercel.com) (altamente recomendado para Next.js)
    -   [Netlify](https://www.netlify.com/)
    -   [Firebase Hosting](https://firebase.google.com/docs/hosting)
    -   Servidores privados (VPS) como DigitalOcean, AWS, etc.

## 2. Pasos para el Despliegue

### Opción A: Despliegue Sencillo con Vercel (Recomendado)

Vercel es la compañía detrás de Next.js y ofrece la forma más sencilla de desplegar tu aplicación.

1.  **Sube tu código a un repositorio Git:**
    -   Crea un repositorio en [GitHub](https://github.com), [GitLab](https://gitlab.com) o [Bitbucket](https://bitbucket.org).
    -   Sigue las instrucciones para subir tu código local al repositorio.

2.  **Importa tu proyecto en Vercel:**
    -   Regístrate o inicia sesión en [Vercel](https://vercel.com/signup) usando tu cuenta de Git.
    -   Desde tu panel de control, haz clic en **"Add New... > Project"**.
    -   Selecciona el repositorio de Git que acabas de crear. Vercel detectará automáticamente que es un proyecto Next.js.
    -   No necesitas configurar nada más. Simplemente haz clic en **"Deploy"**.

3.  **¡Listo!**
    -   Vercel construirá y desplegará tu aplicación. Una vez completado, te proporcionará una URL pública donde podrás ver tu aplicación en vivo.

### Opción B: Despliegue Manual en un Servidor

Si prefieres usar un servidor VPS u otro proveedor, sigue estos pasos generales.

1.  **Construye tu aplicación localmente:**
    -   Abre una terminal en la raíz de tu proyecto.
    -   Instala todas las dependencias:
        ```bash
        npm install
        ```
    -   Crea la versión de producción de tu aplicación:
        ```bash
        npm run build
        ```
    -   Esto generará una carpeta `.next` en tu proyecto, que contiene la aplicación optimizada para producción.

2.  **Sube los archivos a tu servidor:**
    -   Necesitarás subir las siguientes carpetas y archivos a tu servidor:
        -   La carpeta `.next`
        -   La carpeta `public`
        -   El archivo `package.json`
        -   El archivo `next.config.ts` (o `.js`)
    -   Puedes usar herramientas como `scp` o un cliente FTP para transferir los archivos.

3.  **Instala dependencias de producción en el servidor:**
    -   Conéctate a tu servidor a través de SSH.
    -   Navega a la carpeta donde subiste tus archivos.
    -   Instala solo las dependencias necesarias para producción:
        ```bash
        npm install --production
        ```

4.  **Inicia la aplicación:**
    -   Para iniciar el servidor de Next.js, ejecuta el siguiente comando:
        ```bash
        npm start
        ```
    -   Por defecto, la aplicación se ejecutará en el puerto 3000.

5.  **Configura un proxy inverso (Recomendado):**
    -   Para que tu aplicación sea accesible a través de los puertos estándar (80 para HTTP y 443 para HTTPS), es una buena práctica usar un servidor web como **Nginx** o **Apache** como un proxy inverso.
    -   Configura Nginx para que redirija el tráfico del puerto 80 a tu aplicación Next.js que se ejecuta en el puerto 3000.
    -   También puedes usar Nginx para configurar un dominio personalizado y SSL (HTTPS).

## 3. Variables de Entorno

Si tu aplicación llegara a necesitar claves de API u otras configuraciones secretas, deberás gestionarlas a través de variables de entorno.

-   **Localmente:** Crea un archivo `.env.local` en la raíz de tu proyecto.
-   **En Producción (Vercel):** Ve a la configuración de tu proyecto en Vercel, en la sección "Environment Variables", y añádelas allí.
-   **En un Servidor Manual:** Puedes definir las variables de entorno antes de ejecutar el comando `npm start`.

```
MY_API_KEY=valor_secreto npm start
```

¡Con esto, tu aplicación debería estar funcionando en tu servidor! La opción con Vercel es la más directa y recomendada para empezar.