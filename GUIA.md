# Guía: poner la app en los dos celulares

La app ya está hecha y probada. Falta conectarla a dos servicios gratuitos. Esto lo tienes que hacer tú porque son **tus cuentas** (yo no puedo crear cuentas ni entrar con tu contraseña). Son unos 20 minutos, una sola vez.

## ¿Qué es cada cosa y por qué hace falta?

- **GitHub** es donde se guarda la app, y **GitHub Pages** la publica en una dirección de internet (por ejemplo `https://tuusuario.github.io/familia-valencia-moreno`). Esa dirección es la que abren tú y tu esposa en el celular.
  - El repositorio de GitHub gratis es **público**: cualquiera podría ver el *código* de la app. Por eso **no** puse ahí el horario de la niña, el menú ni nada de la familia. Eso va en la base de datos protegida (siguiente punto).
- **Firebase** (de Google) es la **base de datos** donde quedan las marcas, la lista de mercado, los pendientes y el horario. Es lo que hace que si tu esposa marca algo, aparezca marcado en tu celular. Solo pueden entrar los dos correos que tú escribas en las reglas.

Mientras no hagas el paso de Firebase, la app funciona, pero **cada celular por su lado** (arriba dice «📱 Solo este aparato»).

---

## Paso 1 · Crear la cuenta de GitHub y el repositorio (5 min)

1. Entra a **https://github.com/signup** y crea la cuenta (si ya tienes, entra con ella). Anota tu **nombre de usuario**.
2. Arriba a la derecha toca el **+** → **New repository**.
3. En **Repository name** escribe: `familia-valencia-moreno`
4. Marca **Public** (es lo que permite publicarla gratis).
5. **No** marques «Add a README» ni nada más. Toca **Create repository**.
6. Dime en el chat: «listo, mi usuario de GitHub es ____». Yo subo la app.
   - Cuando la suba, se abrirá una ventana de GitHub pidiéndote **iniciar sesión / autorizar**. Acepta tú.

## Paso 2 · Publicarla con GitHub Pages (2 min, después de que yo la suba)

1. En tu repositorio, toca **Settings** (arriba, el engranaje).
2. En el menú de la izquierda toca **Pages**.
3. En **Branch** elige **main** y la carpeta **/ (root)**. Toca **Save**.
4. Espera 1–2 minutos y recarga. Arriba aparecerá: «Your site is live at **https://tuusuario.github.io/familia-valencia-moreno/**». Esa es la dirección de la app.

## Paso 3 · Crear Firebase (10 min)

1. Entra a **https://console.firebase.google.com** con tu cuenta de Google.
2. Toca **Crear un proyecto** (o «Agregar proyecto»). Nombre: `familia-valencia-moreno`. Cuando pregunte por **Google Analytics**, **desactívalo** (no hace falta). Toca **Crear proyecto**.
3. **Registrar la app web:** en la página del proyecto toca el ícono **`</>`** (Web). Apodo: `familia`. **No** marques «Firebase Hosting». Toca **Registrar app**.
4. Te muestra un bloque de código con `const firebaseConfig = { apiKey: "...", authDomain: "...", ... }`. **Cópialo completo y pégamelo en el chat.** (Esos datos no son secretos; lo que protege los datos son las reglas del paso 5.)
5. **Activar el inicio de sesión con Google:** menú de la izquierda → **Compilación / Build** → **Authentication** → **Comenzar** → pestaña **Sign-in method** → **Google** → actívalo, elige tu correo como «correo de asistencia» → **Guardar**.
6. Ahí mismo, en **Authentication** → pestaña **Configuración / Settings** → **Dominios autorizados** → **Agregar dominio** → escribe `tuusuario.github.io` (con tu usuario de GitHub, sin `https://` ni nada más) → **Agregar**.

## Paso 4 · Crear la base de datos (3 min)

1. Menú de la izquierda → **Compilación / Build** → **Firestore Database** → **Crear base de datos**.
2. Ubicación: elige una de Estados Unidos (por ejemplo `nam5` o `us-east1`). **No se puede cambiar después**, pero cualquiera sirve.
3. Elige **Iniciar en modo de producción** → **Crear**.

## Paso 5 · Reglas: solo tú y tu esposa (2 min)

1. En **Firestore Database** toca la pestaña **Reglas / Rules**.
2. Borra todo lo que hay y pega esto, **cambiando los dos correos** por el tuyo y el de tu esposa (los de Gmail con los que van a entrar):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /fvm/{rest=**} {
      allow read, write: if request.auth != null
        && request.auth.token.email_verified == true
        && request.auth.token.email in ['TU_CORREO@gmail.com', 'CORREO_DE_TU_ESPOSA@gmail.com'];
    }
  }
}
```

3. Toca **Publicar**.

Con esto, aunque alguien encuentre la dirección de la app, si entra con otro correo verá «Este correo no tiene permiso».

## Paso 6 · Cargar el plan (una sola vez, desde el computador)

Cuando yo haya puesto tus datos de Firebase en la app (paso 3.4):

1. En el **computador**, abre la dirección de la app y toca **Entrar con Google**.
2. Toca **📂 Cargar plan inicial** y elige el archivo
   `C:\CLAUDE PROYECTOS\FamiliaValenciaMoreno\semilla-privada.json`
   (este archivo **no** se sube a GitHub: tiene el horario de la familia).
3. Sale «¡Plan cargado!». Desde ese momento el horario, el menú y la lista de la quincena están en los dos celulares.

## Paso 7 · En cada celular

1. Abre la dirección en **Chrome** y toca **Entrar con Google** (cada uno con su correo).
2. Toca el botón blanco **📲 Instalar** de arriba (o ⚙️ Ajustes → **Instalar como app**). Si no aparece: menú de Chrome (los 3 puntos ⋮) → **Instalar app**. Queda el ícono **Familia** como cualquier app: abre a pantalla completa, sin barra de internet, y funciona aunque no haya señal (lo marcado se sincroniza cuando vuelva).
3. Prueba: marca algo en un celular y mira que aparezca marcado en el otro (arriba dice «🟢 Sincronizado»).

---

## Cómo se usa cada sección

- **🗓️ Cronograma:** botones *Yo / Hija / Perro / Todos*. En **Día** marcas lo que ya se hizo (queda quién y a qué hora). En **Semana** ves la cuadrícula. Toca ✏️ o un recuadro para cambiar una actividad. «La niña está en vacaciones · cambiar» cambia los horarios a época de colegio.
- **🍲 Menú:** lo que hay que preparar ese día, con ingredientes y cuánto le toca a cada uno. «Ya está preparado» se marca para los dos. «🛒 Al mercado» pasa esos ingredientes a la lista.
- **🛒 Mercado:** escribe lo que falta y toca ＋. Al comprar, márcalo. «Cargar la lista de la quincena» agrega todo lo del menú de 15 días.
- **✅ Pendientes:** actividades de una vez o que se repiten hasta que digas. Cada una con categoría (hasta 8, se cambian en «✏️ Categorías»). Al guardar sale el botón **📅 Agregar a Google Calendar** para el aviso en el celular. Para dejar de repetir una, toca ⏹️ (y bórrala también del calendario).
- **💪 Ejercicio:** la rutina del día según la semana (1 a 12). Toca la foto para verla grande, «¿Cómo se hace?» para la explicación y «▶️ Ver videos». Escribe cuántas repeticiones hiciste en cada serie: la próxima vez te muestra «La vez pasada» para que sepas si subir de nivel. ⏱️ cuenta el descanso.
- **⚙️ Ajustes:** vacaciones/colegio, categorías, cargar plan, descargar copia de seguridad, cerrar sesión.

## Preguntas

- **¿Cuesta algo?** No. GitHub Pages y Firebase (plan gratuito «Spark») alcanzan de sobra para una familia.
- **¿Funciona sin internet?** Sí: lo que marques se guarda y se sincroniza cuando vuelva la señal (arriba dice «🟡 Sin internet»).
- **¿Y si se borra algo?** En ⚙️ → «Descargar copia de seguridad» guardas todo en un archivo; con «Cargar plan inicial o una copia» lo recuperas.
