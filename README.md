# 🎓 Grupo 4 | JavaLearn: plataforma web para aprender Java básico

Aplicación web desarrollada con HTML, CSS y JavaScript, diseñada para enseñar los fundamentos de la programación en Java a estudiantes sin experiencia previa. Combina teoría, ejemplos de código, ejercicios y cuestionarios, e incluye cuentas de usuario para guardar el progreso de cada estudiante, un sistema de puntos e insignias y un certificado al completar el curso.

---

## 👥 Integrantes

| N.º | Apellidos y nombres |
|---|---|
| 1 | Toalombo Punina Jeremy Patricio |
| 2 | Dávila Hernández Gabriel Marcelo |
| 3 | Masabanda Chasiluisa Jeremy Isaac |

---

## 🎯 Objetivo

Desarrollar una plataforma web interactiva para el aprendizaje de Java básico que organice el contenido en módulos progresivos, permita a cada estudiante registrarse e iniciar sesión para conservar su avance, evalúe el aprendizaje mediante cuestionarios y otorgue un certificado de finalización al completar el curso.

---

## ✨ Funcionalidades

- **Curso en 6 módulos** de dificultad creciente: 26 lecciones con ejemplos de código, un error común por módulo, un ejercicio con solución explicada y un cuestionario.
- **Registro e inicio de sesión**: los puntos, las insignias y los módulos completados se guardan por cuenta.
- **Finalización automática de módulos**: un módulo se completa solo cuando se contestan bien todas las preguntas de su cuestionario; si hay errores, se puede reintentar.
- **Puntos e insignias**: sistema de motivación con 360 puntos como máximo y 4 insignias.
- **Reto final**: calculadora de promedio que integra todo lo aprendido.
- **Editor de práctica**: simula la salida de `System.out.println` y `System.out.print`.
- **Glosario**: 28 términos con buscador.
- **Certificado de Java Básico**: se habilita al completar los 6 módulos y se puede imprimir o guardar como PDF.
- **Tema claro y oscuro**, y diseño adaptable a celular, tableta y computador.

---

## 🛠️ Tecnologías utilizadas

- HTML5.
- CSS3 (variables, Grid, Flexbox y diseño adaptable).
- JavaScript (ES6+), sin librerías externas.
- Web Storage API (`localStorage`).
- Web Crypto API (PBKDF2 para proteger contraseñas).
- Node.js (solo para verificar la sintaxis y simular la lógica).
- Git y GitHub.

---

## 📂 Archivos y funciones

### 1. index.html

Define el esqueleto de la página: la cabecera con la navegación, los botones de tema y de cuenta, y el contenedor principal donde se dibujan todas las vistas.

**Elementos principales:**
- `header` con el logo y el menú (Inicio, Curso, Práctica, Glosario).
- `#authBox`: espacio donde aparecen los botones de **Iniciar sesión / Registrarse** o el nombre del usuario y **Salir**.
- `#main`: contenedor que rellena `script.js`.

### 2. styles.css

Contiene la apariencia de toda la aplicación.

**Componentes principales:**
- Variables de color para el tema oscuro y el claro.
- Cabecera fija, tarjetas de módulos (`.mod`), tarjetas generales (`.card`), botones, insignias y barra de progreso.
- Formularios de registro e inicio de sesión (`.auth`).
- Diseño adaptable con `@media` y reglas de impresión para el certificado.
- Estilos del certificado (`.cert`).

### 3. script.js

Contiene el contenido del curso, el estado del usuario y toda la lógica.

**Datos principales:**
- `MODULES`: los 6 módulos con lecciones, error común, cuestionario y ejercicio.
- `GLOSSARY`: términos del glosario.
- `BADGES`: condiciones de las insignias.
- `S`: estado del usuario activo (módulos completados, puntos, logros y fechas).
- `USERS`: cuentas registradas.

**Funciones principales:**
- `show()`: cambia la vista que se muestra sin recargar la página.
- `home()`: dibuja el inicio, la ruta de módulos, el progreso y las insignias.
- `module()`: dibuja la lección, el ejercicio y el cuestionario, y completa el módulo si todo está correcto.
- `project()`: muestra el reto final.
- `editor()`: editor de práctica con salida simulada.
- `glossary()`: glosario con buscador.
- `authView()`: formularios de registro e inicio de sesión.
- `hashPw()` y `newSalt()`: protegen la contraseña con PBKDF2 y una sal aleatoria.
- `startSession()`, `logout()` y `renderAuth()`: administran la sesión y la cabecera.
- `award()` y `save()`: suman puntos una sola vez y guardan el progreso en la cuenta.
- `cert()`: genera el certificado cuando los 6 módulos están completos.
- `theme()`: alterna y recuerda el tema claro u oscuro.

---

## 📚 Contenido del curso

| N.º | Módulo | Nivel | Lecciones | Preguntas |
|---|---|---|---|---|
| 1 | Algoritmos y EPS | Principiante | 4 | 3 |
| 2 | Pseudocódigo y diagramas | Principiante | 4 | 3 |
| 3 | Java básico | Intermedio | 5 | 3 |
| 4 | Condicionales | Intermedio | 4 | 3 |
| 5 | Ciclos repetitivos | Intermedio | 4 | 3 |
| 6 | Validación y pruebas | Avanzado | 5 | 3 |
| | **Total** | | **26** | **18** |

---

## ⭐ Puntos e insignias

| Acción | Puntos | Veces posibles | Total |
|---|---|---|---|
| Contestar bien una pregunta | 10 | 18 | 180 |
| Completar un módulo | 20 | 6 | 120 |
| Abrir la solución de un ejercicio | 5 | 6 | 30 |
| Abrir la solución del reto final | 30 | 1 | 30 |
| **Total** | | | **360** |

Los puntos de cada acción se conceden **una sola vez**. Insignias disponibles: **Primer paso**, **Mitad del curso**, **Curso completo** y **100 puntos**.

---

## 🔐 Cuentas y seguridad

- El registro pide nombre, correo y contraseña (mínimo 6 caracteres).
- La contraseña **no se guarda en texto plano**: se transforma con PBKDF2 (HMAC-SHA-256, 100 000 iteraciones) y una sal aleatoria de 16 bytes.
- Las cuentas y el progreso se guardan en `localStorage` del navegador.
- Sin iniciar sesión se puede explorar el curso, pero el avance no se guarda.

---

## ⚙️ Ejecución

### Requisitos

- Tener un navegador moderno (Chrome, Edge, Firefox o Safari).
- Opcional: un editor de código como Visual Studio Code.

### Pasos de ejecución

1. Clonar o descargar el repositorio.
2. Verificar que `index.html`, `styles.css` y `script.js` estén en la misma carpeta.
3. Abrir `index.html` en el navegador.

**Opción recomendada** (para que todas las funciones de seguridad del navegador estén disponibles), desde una terminal dentro de la carpeta del proyecto:

```bash
python -m http.server 8000
```

Luego abrir `http://localhost:8000` en el navegador.

### Publicación en GitHub Pages

1. Subir los tres archivos a un repositorio.
2. Ir a **Settings → Pages**.
3. Elegir la rama principal y la carpeta raíz, y guardar.
4. GitHub generará un enlace público (con HTTPS) para la página.

---

## 📸 Capturas de funcionamiento

En esta sección se presentan las evidencias visuales del funcionamiento del sistema.

### Pantalla de inicio

*(Agregar captura)*

### Registro de usuario

*(Agregar captura)*

### Inicio de sesión

*(Agregar captura)*

### Lección de un módulo

*(Agregar captura)*

### Cuestionario y módulo completado

*(Agregar captura)*

### Certificado de Java Básico

*(Agregar captura)*

---

## 📊 Distribución de responsabilidades

> Ajustar según el aporte real de cada integrante.

| Integrante | Responsabilidad | Actividades |
|---|---|---|
| Integrante 1 | Contenido del curso | Redacción de lecciones, ejercicios, cuestionarios y glosario en `script.js`. |
| Integrante 2 | Cuentas y lógica de progreso | Registro, inicio de sesión, puntos, insignias y finalización de módulos. |
| Integrante 3 | Diseño e interfaz | `index.html`, `styles.css`, temas, diseño adaptable y certificado. |
| Todos | Documentación y pruebas | Informe en normas APA, README, pruebas y revisión del proyecto. |

---

## ⚠️ Limitaciones

- Al no existir un servidor, las cuentas se guardan solo en el navegador de cada persona: una cuenta creada en un dispositivo no existe en otro, y borrar los datos del navegador elimina el progreso.
- Los datos pueden ser leídos o modificados desde las herramientas del navegador, por lo que no es adecuado para información sensible.
- No hay recuperación de contraseña.
- El certificado no tiene verificación externa ni código único.
- El editor de práctica no ejecuta Java real; solo simula la salida de instrucciones simples.

---

## 📌 Conclusión

El proyecto integra contenido teórico, práctica y evaluación en una sola plataforma, y demuestra cómo construir una aplicación funcional con tecnologías web básicas. La incorporación de cuentas, puntos, insignias y un certificado motiva al estudiante a completar el curso, mientras que la regla de avanzar solo al contestar bien todo el cuestionario refuerza el aprendizaje. Como mejora futura se propone conectar un servidor para sincronizar las cuentas entre dispositivos y verificar los certificados.

---

**Proyecto académico | [Nombre de la asignatura] | Grupo 4**
