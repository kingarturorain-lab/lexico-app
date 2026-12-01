# Léxico: app para Android y PC con sincronización

Léxico no usa Claude ni consume tokens. Todo es gratis: Google guarda tus datos y GitHub compila la app.

Son tres pasos, y cada uno se hace una sola vez:

1. **La hoja de Google** (unos 5 minutos): guarda tus palabras y tu progreso, y sincroniza el celular con la PC.
2. **GitHub** (unos 10 minutos): compila el instalador `.apk` para Android y publica la versión para PC.
3. **Instalar y vincular** (unos 5 minutos).

---

## 1. La hoja de Google (sincronización)

1. Entra a **sheets.google.com** y crea una hoja en blanco. Ponle de nombre **Léxico**.
2. Ve al menú **Extensiones → Apps Script**.
3. Borra el código que aparece y pega todo el contenido de `google-apps-script/Codigo.gs`. Guarda con el ícono 💾.
4. Arriba, elige la función **configurar** y pulsa **Ejecutar**. Google pedirá permisos:
   *Revisar permisos → elige tu cuenta → Configuración avanzada → Ir a Léxico (no seguro) → Permitir.*
   Es seguro porque es tu propio código y solo accede a tu hoja.
5. Pulsa **Implementar → Nueva implementación**:
   - Tipo: ⚙️ **Aplicación web**
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
   - Pulsa **Implementar** y **copia la URL** que termina en `/exec`. Guárdala.
6. *(Opcional)* Para cargar tu base inicial, abre la pestaña **Palabras** y ve a *Archivo → Importar → Subir* `palabras_inicio.csv`. Elige **Insertar filas nuevas en la hoja actual** y separador **punto y coma**. Si hace falta, borra la fila de encabezado repetida.

> Desde ahora, la pestaña **Palabras** es tu base de datos. Puedes añadir, corregir o borrar palabras desde el celular o la PC, como en Excel. Las apps toman los cambios al sincronizar.
> No compartas la URL `/exec`: quien la tenga puede leer y escribir en tu hoja.

## 2. GitHub (compila el APK y publica la versión para PC)

1. Crea una cuenta gratis en **github.com**.
2. Pulsa **+ → New repository**:
   - Nombre: `lexico-app`
   - Visibilidad: **Public**. Así es gratis publicar la versión para PC.
   - Pulsa **Create repository**.
3. En la página del repositorio, pulsa **uploading an existing file**. Descomprime `lexico-app.zip` en tu PC y **arrastra todo su contenido**, incluida la carpeta `.github`. Luego pulsa **Commit changes**.
   - Si la carpeta `.github` no aparece, activa en el Explorador de Windows *Vista → Mostrar → Elementos ocultos*.
4. Ve a **Settings → Pages**. En *Source*, elige **GitHub Actions**.
5. Ve a la pestaña **Actions**. Verás dos procesos: *Compilar APK de Android* y *Publicar versión para PC*. Espera a que ambos tengan el ✅ verde, unos 5 a 8 minutos.
   - Si *Publicar versión para PC* falló porque aún no habías activado Pages, ábrelo y pulsa **Re-run all jobs**.

## 3. Instalar y vincular

### En tu celular Android
1. Desde el celular, entra a `github.com/TU_USUARIO/lexico-app/releases` y descarga **Lexico.apk**.
2. Ábrelo. Android pedirá permitir **instalar apps de fuentes desconocidas** para tu navegador o el administrador de archivos. Acepta e instala.
   - Si Play Protect muestra un aviso, elige **Instalar de todas formas**. Es tu propia app y no está en la Play Store.
3. Abre **Léxico**, ve a la pestaña **Datos**, pega la URL `/exec` y pulsa **Guardar y sincronizar**.
4. En **Avisos**, activa las notificaciones y elige el horario. Llegan aunque la app esté cerrada y sin internet.

### En tu PC
1. Abre en Chrome o Edge: `https://TU_USUARIO.github.io/lexico-app/`
2. En la barra de direcciones, pulsa el ícono **Instalar** (⊕) o ve a *Menú → Instalar Léxico*. Se abrirá en su propia ventana, con ícono en el escritorio y la barra de tareas, y funcionará sin internet.
3. En **Datos**, pega la misma URL `/exec` y pulsa **Guardar y sincronizar**.
4. En **Avisos**, actívalos. En la PC llegan mientras la app está abierta o minimizada.

---

## Cómo funciona la sincronización
- Se sincroniza sola al abrir la app, al volver a ella, poco después de cada repaso o reto, y cuando regresa la conexión.
- Sin internet, todo sigue funcionando y se sube cuando vuelve la señal.
- Si un mismo dato cambia en los dos dispositivos, se conserva el cambio más reciente de cada palabra.
- El indicador junto al contador muestra el estado: ☁️✓ sincronizado · ☁️… sincronizando · ☁️⚠ error · ☁️✕ sin conexión.

## Actualizar la app más adelante
Sube los archivos nuevos al repositorio con **Add file → Upload files**. GitHub compila un APK nuevo y lo publica en *Releases*. Instálalo encima del anterior: como usa la misma firma, conservas tus datos.
