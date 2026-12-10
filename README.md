# Estética Genuinas

Sitio estático responsive para Estética Genuinas, de Karla Malina. No se inventaron precios, horarios, ubicación, certificaciones, promociones, productos, cursos ni testimonios.

## Cómo editar el contenido

Todos los datos de negocio están centralizados en [`data.js`](./data.js):

- `SITE_CONFIG`: nombre, rol, WhatsApp, email, ubicación, ciudad, redes, horarios y rutas de logo/fotos.
- `TREATMENTS`: nombres, categorías, descripciones e íconos de tratamientos.
- `FAQS` y `TESTIMONIALS`: contenido editorial que debe reemplazarse solo con información confirmada.

Para abrir el proyecto en local, serví esta carpeta con cualquier servidor estático (por ejemplo, Live Server). No requiere build ni dependencias.

## Funcionalidades incluidas

- Inicio con hero, propuesta de valor, tratamientos, presentación de Karla, proceso, FAQ, contacto y solicitud de turnos.
- Filtros por categoría y tarjetas dinámicas de tratamientos.
- Formularios de turnos y contacto con vista previa del mensaje.
- Fecha mínima igual al día actual.
- Mensajes de WhatsApp generados automáticamente; la apertura real queda pendiente hasta completar `SITE_CONFIG.whatsapp`.
- Asistente virtual local preparado para conectarse a un backend/serverless seguro. No contiene ni expone ninguna API key.
- Menú móvil, acordeón, scroll suave, reveal al hacer scroll, estados de foco y `prefers-reduced-motion`.

## Recursos visuales integrados

- `assets/logo-realista.png`: logo utilizado en header, footer y favicon.
- `assets/image_20261209_221452.mp4`: video principal del hero, en reproducción automática silenciosa y adaptable al contenedor.

## Datos confirmados

- Nombre comercial: Estética Genuinas.
- Profesional mencionada: Karla Malina.
- Especialidad declarada: dermatocosmiatra y esteticista.
- Servicios proporcionados: depilación láser, limpieza facial profunda, dermaplaning, microneedling/inducción de colágeno, alta frecuencia capilar y asesoramiento/rutinas de cuidado domiciliario.
- Identidad indicada por el pedido: rosa, blanco, rosa pastel y detalles negros; estilo delicado, limpio y sofisticado.

## Datos que faltan confirmar antes de publicar

- URL/usuario de Instagram y Facebook para validar identidad pública.
- Logo oficial, fotos autorizadas y textos de marca.
- Número de WhatsApp, teléfono, email, dirección/ciudad y horarios reales.
- Productos, cursos, equipo adicional, testimonios, promociones, precios, duración y cantidad de sesiones.
- Endpoint serverless para el asistente con IA y política de privacidad.

## Integraciones pendientes

1. Completar `SITE_CONFIG.whatsapp` con el número en formato internacional, sin `+` ni espacios.
2. Completar ubicación, horarios y redes en `data.js`.
3. Reemplazar placeholders visuales por imágenes propias/autorizadas.
4. Conectar los formularios a WhatsApp o a un backend si se necesita persistencia.
5. Implementar `/api/assistant` en servidor antes de conectar un proveedor de IA.
6. Agregar dominio, sitemap, robots.txt y medición analítica al publicar.
