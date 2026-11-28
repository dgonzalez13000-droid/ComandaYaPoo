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

## Contexto del proyecto

**ComandaYa** nace como un ejercicio práctico para aprender POO en JavaScript a partir de un caso cotidiano: la carta y las comandas de un restaurante. Un restaurante ofrece distintos tipos de platos (hamburguesas, pizzas, bebidas) que comparten características (nombre, precio) pero se diferencian en otras, lo que lo hace un ejemplo natural para modelar con clases, herencia y abstracción.

- **Problema que modela:** registrar los platos de un menú y mostrarlos al usuario.
- **Enfoque:** cada concepto de POO se incorpora por etapas, en un archivo propio dentro de `js/` (`0-base.js`, `1-abstraccion.js`, ...), de modo que se pueda ver la evolución del código.
- **Público:** estudiantes que están aprendiendo programación orientada a objetos y manipulación del DOM.
- **Material de apoyo:** la carpeta `Guia/` incluye una guía y una presentación del proyecto.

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
├── docs/                 # Imágenes usadas en el README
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

## Abstracción en el proyecto

La **abstracción** consiste en definir *qué* debe hacer un objeto sin decir *cómo* lo hace cada caso concreto. En ComandaYa, `Plato` es la clase abstracta que representa la idea general de "un plato del menú" (`js/1-abstraccion.js`).

### Diagrama de clases

![Diagrama de clases de la abstracción: Plato (abstracta) y sus subclases Hamburguesa, Pizza y Bebida](docs/abstraccion.svg)

*Las flechas con triángulo vacío indican herencia; el nombre y los métodos en cursiva indican que `Plato` y `icono()` son abstractos.*

### Clase abstracta `Plato`

```js
class Plato {
    constructor(nombre, precio) {
        if (new.target === Plato) {
            throw new TypeError("No se puede instanciar la clase abstracta Plato");
        }
        this.nombre = nombre;
        this.precio = precio;
    }

    icono() {
        throw new Error(`${this.constructor.name} debe implementar el método icono ()`);
    }
}
```

- **No se puede instanciar:** JavaScript no tiene `abstract`, así que se simula con `new.target`. Si alguien escribe `new Plato(...)`, se lanza un `TypeError`. Solo se pueden crear objetos de las subclases.
- **Contrato `icono()`:** todo plato debe tener un icono, pero `Plato` no sabe cuál. Su método lanza un error para obligar a cada subclase a implementarlo.
- **Datos comunes:** `nombre` y `precio` se definen una sola vez en la clase base.

### Subclases concretas

```js
class Hamburguesa extends Plato { icono() { return "🍔"; } }
class Pizza       extends Plato { icono() { return "🍕"; } }
class Bebida      extends Plato { icono() { return "🥤"; } }
```

Cada subclase hereda `nombre` y `precio` y completa el contrato con su propio icono.

### Cómo se usa

Al enviar el formulario se crea la subclase según el tipo elegido y se guarda en el arreglo `platos`:

```js
if (tipo === "Hamburguesa") plato = new Hamburguesa(nombre, precio);
else if (tipo === "Pizza")  plato = new Pizza(nombre, precio);
else                        plato = new Bebida(nombre, precio);
```

La función `dibujar()` recorre `platos` y llama a `p.icono()` sin preguntar de qué tipo es cada uno. Quien dibuja solo conoce la abstracción `Plato`, no los detalles de cada subclase.

### Beneficios

- **Extensible:** para agregar, por ejemplo, `Postre`, basta con crear otra subclase con su `icono()`. `dibujar()` no cambia.
- **Seguro:** si una subclase olvida implementar `icono()`, el error aparece de inmediato y con un mensaje claro.
- **Sin duplicación:** lo común vive en `Plato`.

## Licencia

Consulta el archivo [LICENSE](LICENSE).
