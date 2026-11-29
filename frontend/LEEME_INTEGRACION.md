# Librería Siamés — interfaz original integrada (candidata)

Se conserva el frontend del ZIP grupal, sus imágenes, estilos y navegación. No se modifica el backend desplegado ni el sitio de AWS. El catálogo usa los IDs, precios y stock reales de `/api/v1/products`; las portadas se asocian por título. El botón de importación de catálogo original agrega los 15 productos que falten con ISBN interno ORIG-n, sin borrar los existentes. La importación escribe en la base compartida, requiere ADMIN y confirmación; puede completarse parcialmente si falla una petición. No se ejecutó aquí.

## Prueba local (Windows)
1. Extraer el ZIP. En PowerShell, entrar a la carpeta `libreria-siames-react-main` extraída. Instalar Node 24 LTS (o versión compatible con el package-lock original).
2. En otra ventana PowerShell, abrir un túnel (dejarla abierta):
   `ssh -i "$HOME\Desktop\siames_aws" -N -L 18080:127.0.0.1:8080 ubuntu@34.207.151.164`
3. En la carpeta del proyecto ejecutar `npm ci`, `npm run dev`. Abrir http://localhost:5173/ (o el puerto que Vite indique). El proxy de Vite envía `/api` por el túnel cifrado SSH al backend existente.
4. Ingresar con una cuenta de prueba real del backend. Desde Mi cuenta > CRUD de productos, opcionalmente importar el catálogo original. Comprobar registro, login, CRUD, carrito y pedido; la operación de pedido altera stock real de la base compartida. No introducir datos personales. Cerrar sesión antes de cerrar el túnel. El token se mantiene en memoria; al recargar se requiere iniciar sesión de nuevo.
5. Ejecutar `npm run build`. Si no termina correctamente, NO desplegar. No se pudieron instalar dependencias en el entorno de preparación, por lo que no hay build ni prueba funcional certificada. Se comprobó sintaxis JS/JSX con TypeScript.

## Publicación (solo después de validar)
Mantener el sitio actual hasta completar las pruebas. Compilar en Windows, empaquetar el contenido de dist y transferir con SCP a una carpeta de staging en EC2. Respaldar /var/www/siames antes de reemplazarlo. La configuración Nginx y Spring Boot existente no necesitan cambios. No publicar credenciales ni archivos .env. El acceso HTTP público no es apto para credenciales reales; usar HTTPS para producción.

## Alcance
Conectados en código: login, registro, logout, catálogo, categorías, carrito (selección local), stock, CRUD administrativo y pedidos. El backend no admite proveedores, solicitudes de publicación, gestión administrativa de usuarios, despacho ni cobros: se deshabilitaron los módulos correspondientes o se marcaron pendientes; el dashboard usa cifras del catálogo, no ventas ficticias. Blog, contacto y otras páginas informativas conservan el frontend original; no implican persistencia de backend. Se retiró la lista de contraseñas de prueba del frontend. Las pruebas originales de UI requieren revisión por el cambio de autenticación asíncrona. No se modificó la documentación de entrega.
