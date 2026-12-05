# MERNTASKS-cliente

Interfaz histórica de gestión de tareas y proyectos. Fork de [codigoconjuan/MERNTASKS-cliente](https://github.com/codigoconjuan/MERNTASKS-cliente); se conserva su autoría y su historial.

## Desarrollo
- Node.js 22.12+ (rama 22 LTS) o Node.js 24 LTS.
- `npm ci`, `npm start` (Vite), `npm run build` (salida `dist/`).
- El servidor de desarrollo escucha solo en 127.0.0.1 y redirige /api al backend local 127.0.0.1:4000.
- En producción servir dist con fallback de rutas SPA y API en el mismo origen, o configurar VITE_API_BASE_URL como un origen HTTPS explícito. Para pruebas se permite HTTP de loopback. Las variables VITE_ son públicas; nunca introducir secretos.
- Backend asociado: Anparcus/MERN-servidor. No conectar con credenciales o datos históricos.

## Mantenimiento
Se sustituye Create React App 3 por Vite, conservando el flujo y las rutas de React Router 5 y las animaciones de interfaz. Se mantienen los recursos locales y se eliminan fuentes y estilos CDN; se usa normalize.css local y fuentes de respaldo. Se corrigen la inicialización de sesión, la eliminación de cabeceras al cerrar sesión y el uso de identificadores de tareas devueltos por la API. El token sigue en localStorage por compatibilidad histórica; requiere revisión adicional (CSP y arquitectura de sesión) antes de desplegar.

No se ha autorizado un despliegue. Las pruebas deben usar datos sintéticos y una instancia aislada.
