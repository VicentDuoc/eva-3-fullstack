# Librería Siamés — EVA 3 Fullstack II

Proyecto académico de integración Fullstack (DSY1104).

## Arquitectura
React + Bootstrap → Nginx (AWS EC2 Ubuntu 24.04) → Spring Boot / Java 21 → PostgreSQL (NeonDB).

- [Aplicación desplegada](http://34.207.151.164/)
- [Swagger UI](http://34.207.151.164/swagger-ui/index.html)
- [Health](http://34.207.151.164/api/v1/health)
- [Documentación académica en Drive](https://drive.google.com/drive/folders/15lBH-C0AOGwdPWjxGaGNMmG9GCwPJh8t) (requiere autorización de acceso).

## Estado de validación (29-11-2026)
Verificados: despliegue público, API health HTTP 200, consultas de productos y categorías, Swagger y autenticación administrativa desde el frontend local vía SSH. Pendientes: CRUD desde el frontend publicado (se observó un error de comunicación), prueba de roles, pedidos, SQL directo y Maven test. No se acredita el éxito de dichas pruebas.

## Estructura prevista de entrega
`frontend/`, `backend/`, `deploy/`, `docs/`, `postman/`, `scripts/`. El ZIP previo se conserva como respaldo. El código fuente actualizado debe incorporarse desde las copias efectivamente utilizadas para el despliegue; este README no certifica que ya estén subidas.

## Seguridad
No versionar claves SSH, archivos PEM, contraseñas, JWT, archivos .env reales ni capturas con secretos. Usar datos ficticios y HTTPS para uso fuera de una demostración controlada.
