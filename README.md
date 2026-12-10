# NORTE · Tienda Shopify

![Logo de NORTE](brand/logo/norte-logo-muestra.png)

Tienda online de joyería de acero inoxidable para hombre, con envíos a España y la Unión Europea. La monto en solitario: configuración de la tienda, personalización del tema, identidad de marca y búsqueda de proveedores.

**Estado:** en desarrollo, todavía sin abrir al público.

## Qué he hecho

**Tienda (Shopify)**
- Catálogo, colecciones con SEO y páginas informativas (sobre nosotros, guía de tallas, FAQ, contacto).
- Envíos por zonas: España peninsular y 26 países de la UE, con envío gratis a partir de un importe mínimo.
- Emails de notificación personalizados con la marca.
- Gestión de productos, páginas, menús y envíos mediante la **API GraphQL de Shopify Admin**.

**Tema: animaciones a medida** ([`theme/assets`](theme/assets))
- Entrada escalonada del bloque principal de la portada.
- Secciones que aparecen al hacer scroll con `IntersectionObserver`, solo una vez y solo las que están fuera de pantalla al cargar.
- Respuesta táctil al pulsar botones y zoom suave en las fichas de producto, solo con ratón.
- Solo se animan `transform` y `opacity` para no forzar recálculos de diseño.
- Respeta `prefers-reduced-motion`: si el usuario lo pide, se quita el movimiento y se mantienen los fundidos.
- No se ejecuta dentro del editor de temas de Shopify.

**Marca** ([`brand`](brand))
- Logo en SVG y PNG, variantes negra, blanca y plata.
- Guía de marca: colores, tipografías y tono de los textos.

## Cómo se integra en el tema
Los dos archivos van en `assets/` del tema y se cargan desde `layout/theme.liquid`:

```liquid
{{ 'norte-motion.css' | asset_url | stylesheet_tag }}
<script src="{{ 'norte-motion.js' | asset_url }}" defer></script>
```

## Tecnologías
Shopify (tema Horizon) · Liquid · CSS · JavaScript · Shopify Admin GraphQL API
