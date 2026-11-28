# 🍔 ComandaYaPoo

Aplicativo sencillo para aprender **Programación Orientada a Objetos (POO) en JavaScript**, construido como un menú y sistema de comandas para un restaurante.

## Estado actual

Se implementó el primer pilar de la POO: la **abstracción** (`js/1-abstraccion.js`). Actualmente incluye:

- Clase abstracta `Plato`: no se puede instanciar directamente (`new.target` lanza un `TypeError`) y define el contrato `icono()`, que cada subclase debe implementar.
- Subclases concretas `Hamburguesa` 🍔, `Pizza` 🍕 y `Bebida` 🥤, cada una con su propio `icono()`.
- Formulario que crea la instancia según el tipo elegido y la agrega a la lista `platos`.
- Renderizado del menú (`dibujar()`) como tarjetas con icono, nombre, tipo de clase y precio en pesos colombianos (`pesos()`).
- Mensaje de menú vacío cuando aún no hay platos.
- Animación de entrada para el plato recién agregado.
- Notificaciones tipo *toast* con `avisar(tipo, texto)`, por ejemplo: "Se agregó 🍔 Nombre al menú".

> Pendiente: encapsulamiento y polimorfismo, y el sistema de comandas.

## Tecnologías

- HTML5
- CSS3
- JavaScript (vanilla, sin dependencias)

## Estructura del proyecto

```
ComandaYaPoo/
├── index.html        # Estructura de la página (formulario y menú)
├── css/
│   └── estilos.css   # Estilos de la aplicación
├── js/
│   ├── 0-base.js         # Versión base: formulario y avisos (toast)
│   └── 1-abstraccion.js  # Clases Plato (abstracta) y subclases + renderizado del menú
├── Guia/                 # Guía y presentación del proyecto
├── LICENSE
└── README.md
```

## Cómo ejecutarlo

1. Clona el repositorio:
   ```bash
   git clone https://github.com/jaquimbayoc7/ComandaYaPoo.git
   ```
2. Abre `index.html` en tu navegador (o usa la extensión *Live Server* de VS Code).

No requiere instalación ni compilación.

## Uso

1. Selecciona el **tipo** de plato: Hamburguesa, Pizza o Bebida.
2. Escribe el **nombre** del plato.
3. Ingresa el **precio** (incrementos de 100).
4. Pulsa **Agregar al Menú**: el plato aparece como tarjeta en la sección Menú y se muestra un aviso.

## Objetivos de aprendizaje

- Clases, constructores y métodos.
- Abstracción: clase abstracta `Plato` con método `icono()` obligatorio para las subclases.
- Herencia (`Plato` → `Hamburguesa`, `Pizza`, `Bebida`).
- Encapsulamiento y polimorfismo.
- Manipulación del DOM y manejo de eventos.

## Licencia

Consulta el archivo [LICENSE](LICENSE).
