# Librería Siamés — EVA 3 Fullstack II

Proyecto académico de integración Fullstack (DSY1104), Duoc UC.

## Arquitectura

React + Bootstrap + Vite → Nginx (AWS EC2 Ubuntu 24.04) → Spring Boot / Java 21 → PostgreSQL (NeonDB).

## Enlaces de entrega

- [Frontend](https://github.com/VicentDuoc/eva-3-fullstack/tree/main/frontend)
- [Backend](https://github.com/VicentDuoc/eva-3-fullstack/tree/main/backend)
- [Aplicación desplegada](http://34.228.74.211/)
- [Swagger UI](http://34.228.74.211/swagger-ui/index.html)
- [Catálogo REST](http://34.228.74.211/api/v1/products)
- [Health](http://34.228.74.211/api/v1/health)
- [Documentación académica](https://drive.google.com/drive/folders/15lBH-C0AOGwdPWjxGaGNMmG9GCwPJh8t) (requiere autorización).

## Funcionalidades y evidencias — 29/11/2026

- Catálogo integrado con API REST: GET 200 y respuesta JSON.
- CRUD administrativo de productos: POST 201, PUT 200, DELETE 204 y GET 404 posterior a eliminación.
- Autenticación JWT y control de roles: acceso administrativo y rechazo HTTP 403 de una operación no autorizada de vendedor.
- Registro de cliente y compra simulada, con historial de pedidos y persistencia en PostgreSQL; sin cobro real.
- Conexión SQL directa a NeonDB y comprobación de persistencia y descuento de stock.
- Compilación del frontend con `npm run build` completada correctamente.
- Pruebas automatizadas Maven: resultado final no acreditado.

## Estructura

- `frontend/`: código fuente React, componentes, contextos, páginas, recursos y pruebas.
- `backend/`: API Spring Boot, controladores, servicios, repositorios, entidades, configuración y pruebas.
- `backend-siames.zip`: respaldo anterior; no corresponde a la versión final de entrega.

## Ejecución local

Backend: Java 21 y Maven. Configurar las variables `DB_URL`, `DB_USER`, `DB_PASSWORD` y `JWT_SECRET_BASE64` mediante un entorno privado. Ejecutar desde `backend/`:

```bash
mvn spring-boot:run
```

Frontend: desde `frontend/`, ejecutar:

```bash
npm ci
npm run dev
```

La API usa rutas relativas `/api/v1`; configurar un proxy local al backend cuando corresponda. En AWS, Nginx sirve el frontend y dirige las solicitudes al backend en el puerto 8080.

## Seguridad y alcance

No publicar archivos de entorno, claves SSH ni secretos de producción. El despliegue académico utiliza HTTP y una IP pública que puede cambiar; no introducir datos ni medios de pago reales. Conservar los créditos y el historial de contribuciones del frontend original del equipo.
