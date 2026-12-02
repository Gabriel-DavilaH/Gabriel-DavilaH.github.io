/* ===== JavaLearn – contenido del curso ===== */
// Cada módulo: lesson (secciones), err (error común), quiz (preguntas), ex (ejercicio)
const MODULES = [
{t:"Algoritmos y EPS",
 lesson:[
  {h:"¿Qué es un algoritmo?",p:"Un algoritmo es una lista ordenada de pasos para resolver un problema. Una receta de cocina es un algoritmo. Debe ser preciso (cada paso se entiende sin dudas), finito (termina en algún momento) y ordenado."},
  {h:"El modelo EPS: Entrada, Proceso, Salida",p:"Todo problema se puede dividir en tres partes: Entrada (los datos que recibes), Proceso (lo que haces con ellos) y Salida (el resultado que muestras). Antes de programar, identifica siempre tu E, P y S.",code:"Problema: calcular el promedio de 3 notas\nENTRADA: nota1, nota2, nota3\nPROCESO: promedio = (nota1 + nota2 + nota3) / 3\nSALIDA:  mostrar el promedio"},
  {"h": "Características de un buen algoritmo", "p": "Además de ser preciso, finito y ordenado, un buen algoritmo es definido (con los mismos datos siempre da el mismo resultado), general (sirve para cualquier dato del mismo tipo, no solo para un caso) y eficiente (resuelve el problema sin pasos innecesarios).", "code": "Poco general:  area <- 3 * 4\nGeneral:       area <- base * altura\n\n// El segundo sirve para cualquier rectángulo."},
  {"h": "Etapas para resolver un problema", "p": "Programar no empieza con el teclado. Sigue siempre estas etapas: 1) entender el problema, 2) definir el EPS, 3) diseñar el algoritmo en pseudocódigo o diagrama, 4) codificarlo en Java, 5) probarlo y corregirlo. Saltarte las primeras etapas es la causa más común de programas que no funcionan.", "code": "Problema: decir si un número es par o impar\nENTRADA: numero\nPROCESO: si el residuo de numero / 2 es 0, es par; si no, es impar\nSALIDA:  mostrar \"par\" o \"impar\""}],
 err:"Empezar a escribir código sin saber qué datos entran y qué resultado se espera. Primero define el EPS.",
 quiz:[{q:"En el modelo EPS, ¿qué parte realiza los cálculos?",o:["Entrada","Proceso","Salida"],a:1,e:"El Proceso transforma los datos de entrada en el resultado."},{q:"Verdadero o falso: un algoritmo puede no terminar nunca.",o:["Verdadero","Falso"],a:1,e:"Un algoritmo debe ser finito: tiene que llegar a un final."},
  {"q": "¿Cuál es el primer paso para resolver un problema?", "o": ["Escribir el código", "Entender el problema", "Probar el programa"], "a": 1, "e": "Antes de definir el EPS o programar hay que entender qué se pide."}],
 ex:{l:"Fácil",p:"Identifica la Entrada, el Proceso y la Salida para calcular el área de un rectángulo.",s:"ENTRADA: base y altura\nPROCESO: area = base * altura\nSALIDA: mostrar el area"}},
{t:"Pseudocódigo y diagramas",
 lesson:[
  {h:"Pseudocódigo",p:"El pseudocódigo describe un algoritmo con palabras parecidas a un lenguaje de programación, pero sin reglas estrictas. No se ejecuta: sirve para pensar la solución antes de escribirla en Java.",code:"INICIO\n  LEER base, altura\n  area <- base * altura\n  ESCRIBIR area\nFIN"},
  {h:"Diagramas de flujo",p:"Un diagrama de flujo dibuja el algoritmo con símbolos unidos por flechas: óvalo (inicio/fin), paralelogramo (entrada/salida), rectángulo (proceso) y rombo (decisión).",code:"(Inicio)\n   |\n/ Leer nota /\n   |\n<nota >= 70?> --Sí--> [Aprobado]\n   |No\n[Reprobado]\n   |\n(Fin)"},
  {"h": "Estructuras de control en pseudocódigo", "p": "Todo algoritmo se construye con solo tres estructuras. La secuencial ejecuta las instrucciones una tras otra. La selectiva decide entre caminos con SI...SINO. La repetitiva repite instrucciones con MIENTRAS o PARA.", "code": "SECUENCIAL\n  LEER a\n  b <- a * 2\n  ESCRIBIR b\n\nSELECTIVA\n  SI nota >= 70 ENTONCES\n    ESCRIBIR \"Aprobado\"\n  SINO\n    ESCRIBIR \"Reprobado\"\n  FIN SI\n\nREPETITIVA\n  PARA i <- 1 HASTA 5 HACER\n    ESCRIBIR i\n  FIN PARA"},
  {"h": "Buenas prácticas al diseñar", "p": "Usa nombres que expliquen el dato (promedio, no x), sangra las instrucciones que están dentro de un SI o un PARA, y usa paréntesis para que el orden de las operaciones sea claro. En los diagramas, un solo inicio y un solo fin, y el rombo siempre con dos salidas. El pseudocódigo es más rápido de escribir y se parece al código; el diagrama es más visual para ver el recorrido completo.", "code": "Malo:   x <- a + b + c / 3          (¿qué es x? y c / 3 se calcula primero)\nBueno:  promedio <- (a + b + c) / 3"}],
 err:"Mezclar sintaxis de Java (como puntos y comas) en el pseudocódigo, o dibujar un diagrama sin inicio ni fin.",
 quiz:[{q:"¿Qué símbolo representa una decisión en un diagrama de flujo?",o:["Óvalo","Rectángulo","Rombo"],a:2,e:"El rombo tiene dos salidas: Sí y No."},{q:"Verdadero o falso: el pseudocódigo se puede ejecutar directamente en el computador.",o:["Verdadero","Falso"],a:1,e:"Es solo una guía; hay que traducirlo a un lenguaje como Java."},
  {"q": "¿Qué estructura de control repite instrucciones?", "o": ["Secuencial", "Selectiva", "Repetitiva"], "a": 2, "e": "La repetitiva (MIENTRAS, PARA) repite; la selectiva decide; la secuencial va en orden."}],
 ex:{l:"Fácil",p:"Escribe el pseudocódigo que lea dos números y muestre su suma.",s:"INICIO\n  LEER a, b\n  suma <- a + b\n  ESCRIBIR suma\nFIN"}},
{t:"Java básico",
 lesson:[
  {h:"Estructura, variables y salida",p:"Todo programa Java vive dentro de una clase y arranca en el método main. Una variable es una cajita con nombre que guarda un dato. Tipos comunes: int (enteros), double (decimales), boolean (true/false), char (un carácter) y String (texto). Con final creas constantes.",code:"public class Perfil {\n  public static void main(String[] args) {\n    String nombre = \"Ana\";\n    int edad = 19;\n    final double IVA = 0.15;\n    System.out.println(\"Hola \" + nombre + \", edad \" + edad);\n  }\n}"},
  {h:"Del EPS a Java con Scanner",p:"Scanner lee lo que el usuario escribe. Así se traduce un EPS a código: la Entrada con Scanner, el Proceso con operaciones y la Salida con println.",code:"import java.util.Scanner;\npublic class Area {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    System.out.print(\"Base: \");\n    double base = sc.nextDouble();\n    System.out.print(\"Altura: \");\n    double altura = sc.nextDouble();\n    double area = base * altura;\n    System.out.println(\"Area: \" + area);\n  }\n}"},
  {"h": "De código a programa: compilar y ejecutar", "p": "Escribes el código fuente en un archivo .java. El compilador javac lo traduce a bytecode (archivo .class). La JVM (máquina virtual de Java) ejecuta ese bytecode, y por eso el mismo programa corre en Windows, Mac o Linux. El nombre del archivo debe coincidir con el de la clase pública.", "code": "Perfil.java  --javac-->  Perfil.class  --java-->  resultado en consola\n\nEn la terminal:\njavac Perfil.java\njava Perfil"},
  {"h": "Operadores aritméticos y conversión de tipos", "p": "Java tiene + - * / y % (residuo). Con enteros, la división descarta los decimales: 7 / 2 da 3. Para obtener decimales, al menos uno de los operandos debe ser double; el casting convierte un tipo en otro, por ejemplo (double) a. El orden de las operaciones es: paréntesis, luego * / %, luego + -.", "code": "int a = 7, b = 2;\nSystem.out.println(a / b);           // 3   (división entera)\nSystem.out.println(a % b);           // 1   (residuo)\nSystem.out.println((double) a / b);  // 3.5\nSystem.out.println(2 + 3 * 4);       // 14\nSystem.out.println((2 + 3) * 4);     // 20"},
  {"h": "Nombres de variables y comentarios", "p": "Un nombre empieza con letra, no lleva espacios ni símbolos (salvo _ y $) y no puede ser una palabra reservada como class o int. Java distingue mayúsculas: edad y Edad son variables distintas. Por convención, las variables usan camelCase (notaFinal) y las clases empiezan con mayúscula (HolaMundo). Los comentarios los ignora el compilador y sirven para explicar el código.", "code": "// Bien\nint notaFinal = 9;\ndouble precioTotal = 12.5;\n\n// Mal (no compila)\n// int 2nota = 9;        empieza con número\n// int nota final = 9;   tiene espacio\n// int class = 9;        palabra reservada\n\n/* Comentario\n   de varias líneas */"}],
 err:"Olvidar el punto y coma al final de la línea, o escribir string en minúscula (el tipo correcto es String).",
 quiz:[{q:"¿Qué tipo guarda el valor 3.14?",o:["int","double","String"],a:1,e:"double guarda números con decimales."},{q:"Verdadero o falso: una variable declarada con final puede cambiar su valor.",o:["Verdadero","Falso"],a:1,e:"final la vuelve constante: no se puede reasignar."},
  {"q": "¿Qué imprime System.out.println(7 / 2) con enteros?", "o": ["3.5", "3", "4"], "a": 1, "e": "Con enteros la división descarta los decimales: 7 / 2 da 3."}],
 ex:{l:"Intermedio",p:"Escribe el código Java que lea un número entero y muestre su doble.",s:"Scanner sc = new Scanner(System.in);\nSystem.out.print(\"Numero: \");\nint n = sc.nextInt();\nSystem.out.println(\"Doble: \" + (n * 2));"}},
{t:"Condicionales",
 lesson:[{h:"if, else if y switch",p:"Las condicionales deciden qué código se ejecuta, como elegir un camino según el clima. Se combinan con operadores relacionales (== != > < >= <=) y lógicos (&& y, || o, ! no).",code:"int nota = 85;\nif (nota >= 90) {\n  System.out.println(\"Excelente\");\n} else if (nota >= 70) {\n  System.out.println(\"Aprobado\");\n} else {\n  System.out.println(\"Reprobado\");\n}\n\nint dia = 2;\nswitch (dia) {\n  case 1: System.out.println(\"Lunes\"); break;\n  case 2: System.out.println(\"Martes\"); break;\n  default: System.out.println(\"Otro\");\n}"},
  {"h": "Operadores relacionales y lógicos", "p": "Los operadores relacionales comparan y dan true o false. Los lógicos combinan condiciones: && (y) exige que ambas sean verdaderas, || (o) basta con una, y ! (no) invierte el resultado. Cuidado: una condición como 5 menor que x menor que 10 no se escribe en cadena en Java; se separa con &&.", "code": "A      B      A && B   A || B   !A\ntrue   true   true     true     false\ntrue   false  false    true     false\nfalse  true   false    true     true\nfalse  false  false    false    true\n\nif (x > 5 && x < 10) { ... }   // x entre 5 y 10"},
  {"h": "Condicionales anidadas y operador ternario", "p": "Un if puede contener otro if: así se revisan condiciones en orden. Si solo necesitas elegir entre dos valores, el operador ternario es una forma corta de escribir un if-else: condición ? valorSiVerdadero : valorSiFalso.", "code": "int edad = 20;\nboolean tieneLicencia = true;\nif (edad >= 18) {\n  if (tieneLicencia) {\n    System.out.println(\"Puede conducir\");\n  } else {\n    System.out.println(\"Necesita licencia\");\n  }\n} else {\n  System.out.println(\"Es menor de edad\");\n}\n\nString estado = (edad >= 18) ? \"Mayor\" : \"Menor\";"},
  {"h": "Comparar texto con equals", "p": "Para números y caracteres se usa ==. Pero un String es un objeto: con == se comparan referencias, no el contenido, y el resultado puede sorprenderte. Para comparar el texto se usa el método equals(); equalsIgnoreCase() hace lo mismo sin distinguir mayúsculas.", "code": "String clave = \"java\";\nif (clave.equals(\"java\")) {\n  System.out.println(\"Acceso permitido\");\n}\nif (clave.equalsIgnoreCase(\"JAVA\")) {\n  System.out.println(\"También coincide\");\n}"}],
 err:"Usar = para comparar (se usa ==, y equals() para texto), o olvidar break en un switch.",
 quiz:[{q:"¿Qué se imprime con nota = 75 en el ejemplo?",o:["Excelente","Aprobado","Reprobado"],a:1,e:"75 no llega a 90, pero sí a 70."},{q:"Verdadero o falso: && es verdadero si al menos una condición lo es.",o:["Verdadero","Falso"],a:1,e:"Eso es ||. && exige que ambas sean verdaderas."},
  {"q": "¿Cómo se comparan correctamente dos textos en Java?", "o": ["a == b", "a.equals(b)", "a = b"], "a": 1, "e": "equals() compara el contenido; == compara referencias y = asigna un valor."}],
 ex:{l:"Intermedio",p:"Imprime «mayor de edad» si edad >= 18 y «menor de edad» en otro caso.",s:"if (edad >= 18) {\n  System.out.println(\"mayor de edad\");\n} else {\n  System.out.println(\"menor de edad\");\n}"}},
{t:"Ciclos repetitivos",
 lesson:[{h:"for, while y do-while",p:"Los ciclos repiten instrucciones. Usa for cuando sabes cuántas veces, while cuando depende de una condición y do-while si debe ejecutarse al menos una vez. Un contador cuenta cuántas veces pasa algo; un acumulador suma valores.",code:"int suma = 0;                 // acumulador\nfor (int i = 1; i <= 5; i++) {\n  suma += i;\n}\nSystem.out.println(suma);     // 15\n\nint n = 3;\nwhile (n > 0) {\n  System.out.println(n);\n  n--;\n}"},
  {"h": "Contadores, acumuladores y valor centinela", "p": "Un contador suma 1 en cada vuelta (cantidad++) y un acumulador suma un valor distinto (suma += n). Cuando no sabes cuántos datos habrá, usa un valor centinela: un dato especial, como 0, que le avisa al ciclo que debe terminar. Este patrón calcula un promedio de cualquier cantidad de números.", "code": "Scanner sc = new Scanner(System.in);\nint suma = 0, cantidad = 0;\nSystem.out.print(\"Número (0 para terminar): \");\nint n = sc.nextInt();\nwhile (n != 0) {            // 0 es el centinela\n  suma += n;                // acumulador\n  cantidad++;               // contador\n  System.out.print(\"Número (0 para terminar): \");\n  n = sc.nextInt();\n}\nif (cantidad > 0) {\n  System.out.println(\"Promedio: \" + (double) suma / cantidad);\n}"},
  {"h": "Ciclos anidados", "p": "Un ciclo anidado es un ciclo dentro de otro. El ciclo interno se repite completo por cada vuelta del externo. Sirve para trabajar con tablas, filas y columnas. Si el externo da 3 vueltas y el interno 3, el cuerpo se ejecuta 3 x 3 = 9 veces.", "code": "for (int i = 1; i <= 3; i++) {\n  for (int j = 1; j <= 3; j++) {\n    System.out.print(i * j + \"\\t\");\n  }\n  System.out.println();\n}\n// Salida:\n// 1   2   3\n// 2   4   6\n// 3   6   9"},
  {"h": "break, continue y cómo elegir el ciclo", "p": "break termina el ciclo de inmediato y continue salta a la siguiente vuelta. Para elegir el ciclo: usa for cuando sabes cuántas veces repetir, while cuando depende de una condición y puede no ejecutarse ni una vez, y do-while cuando debe ejecutarse al menos una vez (por ejemplo, al validar un dato).", "code": "for (int i = 1; i <= 10; i++) {\n  if (i == 3) continue;    // salta el 3\n  if (i == 6) break;       // termina el ciclo en 6\n  System.out.println(i);   // imprime 1, 2, 4, 5\n}"}],
 err:"Ciclo infinito: olvidar actualizar la variable de control (por ejemplo, no hacer n--).",
 quiz:[{q:"¿Cuántas veces corre for (int i=0; i<5; i++)?",o:["4","5","6"],a:1,e:"i toma los valores 0, 1, 2, 3 y 4."},{q:"Verdadero o falso: do-while ejecuta el cuerpo al menos una vez.",o:["Verdadero","Falso"],a:0,e:"La condición se evalúa al final."},
  {"q": "¿Qué hace break dentro de un ciclo?", "o": ["Salta a la siguiente vuelta", "Termina el ciclo", "Reinicia el ciclo"], "a": 1, "e": "break sale del ciclo; continue es el que salta a la siguiente vuelta."}],
 ex:{l:"Fácil",p:"Imprime los números del 1 al 10 con un for.",s:"for (int i = 1; i <= 10; i++) {\n  System.out.println(i);\n}"}},
{t:"Validación y pruebas",
 lesson:[
  {h:"Validar datos de entrada",p:"Un usuario puede escribir cualquier cosa: un número negativo, una letra, nada. Validar es comprobar que el dato sirve antes de usarlo. El ciclo do-while es ideal: repite la pregunta hasta que el dato sea correcto.",code:"Scanner sc = new Scanner(System.in);\nint nota;\ndo {\n  System.out.print(\"Nota (0 a 10): \");\n  while (!sc.hasNextInt()) {   // no es número\n    sc.next();\n    System.out.print(\"Escribe un número: \");\n  }\n  nota = sc.nextInt();\n} while (nota < 0 || nota > 10);"},
  {h:"Casos de prueba",p:"Probar es ejecutar tu programa con datos elegidos para encontrar fallos. Prueba siempre tres tipos de casos: normales (un valor típico), límite (los bordes, como 0 y 10) e inválidos (valores que deben rechazarse). La prueba de escritorio consiste en seguir el código a mano con una tabla de valores.",code:"Programa: nota válida de 0 a 10\nCaso normal:   5   -> se acepta\nCaso límite:   10  -> se acepta\nCaso límite:   0   -> se acepta\nCaso inválido: -3  -> vuelve a preguntar\nCaso inválido: 11  -> vuelve a preguntar"},
  {"h": "Tipos de errores", "p": "Hay tres clases de errores. Los de sintaxis rompen las reglas del lenguaje: el compilador los avisa y no deja ejecutar. Los de ejecución ocurren mientras el programa corre y lo detienen (una excepción). Los lógicos son los más difíciles: el programa corre sin avisos, pero el resultado es incorrecto.", "code": "// Error de sintaxis: falta el punto y coma\nint x = 5\n\n// Error de ejecución: división entera entre cero\nint r = 10 / 0;      // ArithmeticException\n\n// Error lógico: compila y corre, pero el promedio sale mal\ndouble promedio = n1 + n2 + n3 / 3;   // faltan los paréntesis"},
  {"h": "Prueba de escritorio paso a paso", "p": "La prueba de escritorio consiste en seguir el programa a mano con una tabla: una columna por cada variable y una fila por cada paso. Así ves cómo cambian los valores y encuentras errores sin ejecutar nada. Aquí la tabla muestra los valores después de cada vuelta del ciclo.", "code": "int suma = 0;\nfor (int i = 1; i <= 3; i++) {\n  suma += i;\n}\n\nPaso     i   suma   ¿i <= 3?\ninicio   -   0      -\nvuelta 1 1   1      sí\nvuelta 2 2   3      sí\nvuelta 3 3   6      sí\nfin      4   6      no (el ciclo termina)"},
  {"h": "Cómo leer un mensaje de error", "p": "Cuando el compilador falla, el mensaje te dice el archivo, el número de línea y qué esperaba. Léelo de arriba hacia abajo, ve a esa línea (el problema a veces está en la línea anterior) y corrige un error a la vez. Para errores lógicos, imprime los valores de las variables con println y compáralos con tu prueba de escritorio.", "code": "Main.java:5: error: ';' expected\n    int x = 5\n             ^\n1 error"}],
 err:"Probar solo con un dato que funciona y asumir que el programa está bien. Los errores suelen esconderse en los límites.",
 quiz:[{q:"Para una nota válida de 0 a 10, ¿cuál es un caso límite?",o:["5","10","-3"],a:1,e:"10 está justo en el borde del rango permitido; -3 es un caso inválido."},{q:"Verdadero o falso: validar la entrada ayuda a evitar errores del programa.",o:["Verdadero","Falso"],a:0,e:"Rechazar datos incorrectos a tiempo evita resultados erróneos o caídas."},
  {"q": "Un programa corre, pero muestra un promedio incorrecto. ¿Qué tipo de error es?", "o": ["De sintaxis", "Lógico", "De compilación"], "a": 1, "e": "Si corre sin avisos pero el resultado está mal, el error está en la lógica."}],
 ex:{l:"Avanzado",p:"Escribe un do-while que pida una edad y repita hasta que esté entre 0 y 120.",s:"int edad;\ndo {\n  System.out.print(\"Edad: \");\n  edad = sc.nextInt();\n} while (edad < 0 || edad > 120);"}}
];

const GLOSSARY = {
 "Algoritmo":"Lista ordenada, precisa y finita de pasos para resolver un problema.",
 "EPS":"Modelo Entrada-Proceso-Salida para analizar un problema antes de programarlo.",
 "Pseudocódigo":"Descripción de un algoritmo con lenguaje casi natural, sin reglas estrictas.",
 "Diagrama de flujo":"Dibujo del algoritmo con símbolos y flechas.",
 "Variable":"Espacio con nombre en memoria que guarda un dato.",
 "Tipo de dato":"Clase de valor que guarda una variable: int, double, String, boolean…",
 "Compilador":"Programa que traduce tu código fuente a bytecode (javac).",
 "JVM":"Máquina virtual que ejecuta el bytecode de Java.",
 "Condicional":"Estructura que ejecuta código solo si se cumple una condición.",
 "Ciclo (bucle)":"Estructura que repite instrucciones mientras se cumpla una condición.",
 "Contador":"Variable que aumenta de uno en uno para contar repeticiones o eventos.",
 "Acumulador":"Variable que va sumando valores en cada vuelta de un ciclo.",
 "Validación":"Comprobar que un dato de entrada es correcto antes de usarlo.",
 "Caso de prueba":"Dato de ejemplo con el resultado esperado para comprobar un programa.",
 "Prueba de escritorio":"Seguir el algoritmo a mano, paso a paso, con una tabla de valores.",
 "Bytecode":"Código intermedio (archivo .class) que genera javac y ejecuta la JVM.",
 "Operador":"Símbolo que realiza una operación: aritméticos (+ - * / %), relacionales (== !=) y lógicos (&& || !).",
 "Casting":"Conversión explícita de un tipo de dato a otro, por ejemplo (double) numero.",
 "Concatenación":"Unir textos con el operador +.",
 "Comentario":"Texto que el compilador ignora; explica el código (// o /* */).",
 "camelCase":"Convención de nombres: primera palabra en minúscula y las siguientes con mayúscula inicial (notaFinal).",
 "Operador ternario":"Forma corta de if-else: condición ? valorSiVerdadero : valorSiFalso.",
 "Valor centinela":"Dato especial que indica el fin de una lectura de datos, como 0.",
 "Ciclo anidado":"Ciclo dentro de otro; el interno se repite completo en cada vuelta del externo.",
 "Error de sintaxis":"Código mal escrito; el compilador lo detecta y no deja ejecutar.",
 "Error de ejecución":"Fallo que ocurre mientras el programa corre, como dividir entre cero.",
 "Error lógico":"El programa corre pero da un resultado incorrecto por un fallo de razonamiento.",
 "Excepción":"Evento de error en tiempo de ejecución, por ejemplo ArithmeticException."
};

const BADGES = [
 ["Primer paso",s=>Object.keys(s.done).length>=1],
 ["Mitad del curso",s=>Object.keys(s.done).length>=3],
 ["Curso completo",s=>Object.keys(s.done).length===MODULES.length],
 ["100 puntos",s=>s.pts>=100]
];

/* ===== Cuentas y guardado (localStorage) ===== */
// Cada cuenta guarda su propio progreso: { name, salt, hash, data:{done,pts,got} }
const EMPTY = () => ({done:{},pts:0,got:{},dates:{}});
const USERS_KEY = "javalearn-users", SESSION_KEY = "javalearn-session";
const readJSON = (k,d) => { try{ return JSON.parse(localStorage.getItem(k)) || d; }catch(e){ return d; } };
const writeJSON = (k,v) => { try{ localStorage.setItem(k, JSON.stringify(v)); return true; }catch(e){ return false; } };
let USERS = readJSON(USERS_KEY, {});
let CUR = null;          // correo de la sesión activa (null = invitado)
let S = EMPTY();         // estado que se está usando ahora
try{ const s = localStorage.getItem(SESSION_KEY); if(s && USERS[s]) CUR = s; }catch(e){}
// Invitado: arranca con el progreso antiguo (si existía) y no se guarda hasta registrarse.
S = Object.assign(EMPTY(), CUR ? USERS[CUR].data : readJSON("javalearn", {}));
const save = () => { if(CUR){ USERS[CUR].data = S; writeJSON(USERS_KEY, USERS); } };
const $ = s => document.querySelector(s);
const esc = t => t.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const award = (k,n) => { if(!S.got[k]){ S.got[k]=1; S.pts+=n; save(); } };

/* ===== Registro, inicio y cierre de sesión ===== */
const toHex = b => [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
const newSalt = () => toHex(crypto.getRandomValues(new Uint8Array(16)));
async function hashPw(pw, salt){
  if(window.crypto && crypto.subtle){   // PBKDF2: la contraseña nunca se guarda en claro
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({name:"PBKDF2", salt:new TextEncoder().encode(salt), iterations:100000, hash:"SHA-256"}, key, 256);
    return toHex(bits);
  }
  let h = 5381; for(const c of salt+pw) h = (h*33) ^ c.charCodeAt(0);   // respaldo si el navegador no tiene crypto.subtle
  return "x" + (h>>>0).toString(16);
}
function renderAuth(){
  $("#authBox").innerHTML = CUR
    ? `<span class="user">👤 ${esc(USERS[CUR].name)}</span><button type="button" id="logout">Salir</button>`
    : `<button type="button" data-view="login">Iniciar sesión</button><button type="button" class="cta" data-view="register">Registrarse</button>`;
  if(CUR) $("#logout").onclick = logout;
}
function startSession(email){
  CUR = email;
  try{ localStorage.setItem(SESSION_KEY, email); }catch(e){}
  S = Object.assign(EMPTY(), USERS[email].data);
  renderAuth(); show("home");
}
function logout(){
  CUR = null; S = EMPTY();
  try{ localStorage.removeItem(SESSION_KEY); }catch(e){}
  renderAuth(); show("home");
}
function authView(mode){
  const reg = mode === "register", hasProgress = S.pts > 0 || Object.keys(S.done).length > 0;
  $("#main").innerHTML = `<h2>${reg?"Crear cuenta":"Iniciar sesión"}</h2>
  <p class="lead">${reg?"Regístrate para guardar tus puntos, logros y módulos completados.":"Entra para continuar donde lo dejaste."}</p>
  ${reg && hasProgress ? `<p class="fb">Tu progreso actual (${S.pts} puntos) se guardará en la nueva cuenta.</p>` : ""}
  <form id="authForm" class="card auth" novalidate>
    ${reg?`<label>Nombre<input name="name" type="text" autocomplete="name" maxlength="40"></label>`:""}
    <label>Correo<input name="email" type="email" autocomplete="email"></label>
    <label>Contraseña${reg?" (mínimo 6 caracteres)":""}<input name="pw" type="password" autocomplete="${reg?"new-password":"current-password"}"></label>
    ${reg?`<label>Repite la contraseña<input name="pw2" type="password" autocomplete="new-password"></label>`:""}
    <div class="err" id="authErr" role="alert"></div>
    <button class="primary" type="submit">${reg?"Registrarme":"Entrar"}</button>
    <p class="fb">${reg?`¿Ya tienes cuenta? <a class="lnk" href="#" data-view="login">Inicia sesión</a>`:`¿Aún no tienes cuenta? <a class="lnk" href="#" data-view="register">Regístrate</a>`}</p>
  </form>`;
  $("#authForm").onsubmit = async e => {
    e.preventDefault();
    const f = e.target, err = $("#authErr"), email = f.email.value.trim().toLowerCase(), pw = f.pw.value;
    const fail = m => { err.textContent = m; };
    if(!/^\S+@\S+\.\S+$/.test(email)) return fail("Escribe un correo válido.");
    if(reg){
      const name = f.name.value.trim();
      if(!name) return fail("Escribe tu nombre.");
      if(pw.length < 6) return fail("La contraseña debe tener al menos 6 caracteres.");
      if(pw !== f.pw2.value) return fail("Las contraseñas no coinciden.");
      if(USERS[email]) return fail("Ese correo ya está registrado. Inicia sesión.");
      const salt = newSalt();
      USERS[email] = {name, salt, hash: await hashPw(pw, salt), data: JSON.parse(JSON.stringify(S))};
      if(!writeJSON(USERS_KEY, USERS)){ delete USERS[email]; return fail("No se pudo guardar la cuenta (¿almacenamiento bloqueado?)."); }
      try{ localStorage.removeItem("javalearn"); }catch(e){}   // el progreso antiguo ya vive en la cuenta
      startSession(email);
    } else {
      const u = USERS[email];
      if(!u || u.hash !== await hashPw(pw, u.salt)) return fail("Correo o contraseña incorrectos.");
      startSession(email);
    }
  };
}

/* ===== Navegación y vistas ===== */
const LEVEL=["Principiante","Principiante","Intermedio","Intermedio","Intermedio","Avanzado"];
const TAGC=[0,0,1,1,1,2];
const ICON=["⌘","▤","{ }","⑂","↻","✓"];
const DESC=["Entrada, proceso y salida como modelo de resolución.","Representación gráfica y flujo lógico antes de codificar.","Sintaxis elemental, tipos de datos y lectura con Scanner.","Toma de decisiones con estructuras if, else y switch.","Repeticiones controladas con for, while y do-while.","Casos límite, validación de datos y verificación de salida."];
function show(v){
  $("#main").classList.toggle("narrow", v!=="home" && v!=="course");
  if(v==="home"||v==="course") home(); else if(v==="editor") editor(); else if(v==="glossary") glossary(); else if(v==="project") project(); else if(v==="login"||v==="register") authView(v); else if(v==="certall") cert("all"); else module(+v.slice(1));
  document.querySelectorAll("header nav a").forEach(a=>a.classList.toggle("on",a.dataset.view===v));
  if(v==="course") $("#curso").scrollIntoView(); else window.scrollTo(0,0);
}
document.addEventListener("click",e=>{const el=e.target.closest("[data-view]"); if(el){e.preventDefault(); show(el.dataset.view);}});
document.addEventListener("keydown",e=>{ if(e.key==="Enter" && e.target.tagName==="ARTICLE" && e.target.dataset.view) show(e.target.dataset.view); });

/* ===== Inicio: portada + ruta de módulos ===== */
function home(){
  const n = Object.keys(S.done).length, pct = Math.round(n/MODULES.length*100);
  const certsHtml = n===MODULES.length
    ? `<div class="certs"><b>🎓 ¡Curso completado!</b><br><button class="primary" type="button" data-view="certall">🏆 Ver mi certificado de Java Básico</button></div>`
    : `<p class="fb">🎓 Completa los ${MODULES.length} módulos para obtener tu certificado de Java Básico (${n}/${MODULES.length}).</p>`;
  $("#main").innerHTML = `<section class="hero"><div>
    <p class="eyebrow"><i></i>Ruta de aprendizaje · Java</p>
    <h1>Tu próximo nivel empieza con <span class="grad">Java.</span></h1>
    <p class="lead">Aprende a programar desde cero. Comprende cada concepto, escribe tu código y conviértete en creador de soluciones.</p>
    <div class="btns"><button class="primary" type="button" data-view="course">Explorar el curso →</button><button type="button" data-view="editor">▶ Ver práctica</button></div>
    <ul class="stats"><li><b>0${MODULES.length}</b>Módulos</li><li><b>Desde 0</b>Sin experiencia</li><li><b>Aprende</b>A tu ritmo</li></ul></div>
    <div class="win"><div class="wbar"><span>HolaMundo.java</span><em>JAVA</em></div>
<pre><span class="ln">1</span><span class="k">public class</span> HolaMundo {
<span class="ln">2</span>    <span class="k">public static void</span> main(<span class="t">String</span>[] args) {
<span class="ln">3</span>        System.out.println(<span class="s">"¡Hola, mundo!"</span>);
<span class="ln">4</span>    }
<span class="ln">5</span>}</pre>
    <div class="con"><small>CONSOLA</small><br>¡Hola, mundo!<span class="cur"></span></div>
    <span class="chip c1">✓ Tu primera línea de código</span><span class="chip c2">{ } Aprende haciendo</span></div></section>
  <section id="curso"><div class="head"><div><h2>Aprende paso a paso</h2><p>Una ruta clara: desde tus primeras instrucciones hasta crear programas completos.</p></div>
    <div class="prog"><small>Tu progreso</small><b>${pct}% completado</b><div class="track"><i style="width:${pct}%"></i></div></div></div>
  <div class="grid">${MODULES.map((m,i)=>`<article class="mod ${S.done[i]?"done":""}" data-view="m${i}" tabindex="0">
    <div class="top"><span>0${i+1}</span><span class="ic">${ICON[i]}</span></div><h3>${m.t}</h3><p>${DESC[i]}</p>
    <div class="meta"><span>${m.lesson.length} lecciones · ${m.quiz.length} preguntas</span><span class="tag t${TAGC[i]}">${LEVEL[i]}</span></div>
    <b class="go"><span>${S.done[i]?"Completado ✓":"Explorar módulo"}</span><span>→</span></b></article>`).join("")}
    <article class="mod final" data-view="project" tabindex="0"><div class="top"><small>RETO FINAL</small><span class="ic">✦</span></div><h3>Construye un proyecto</h3><p>Combina lo aprendido y crea tu primera aplicación completa.</p><b class="go"><span>Ver proyecto</span><span>→</span></b></article></div>
  <div class="card me">${CUR?`<p class="fb">👋 Hola, <b>${esc(USERS[CUR].name)}</b>. Tu progreso se guarda en tu cuenta.</p>`:`<p class="fb">⚠️ No has iniciado sesión: tu progreso no se guardará. <a class="lnk" href="#" data-view="login">Inicia sesión</a> o <a class="lnk" href="#" data-view="register">crea una cuenta</a>.</p>`}<b>${S.pts} puntos</b> · ${BADGES.map(b=>`<span class="badge ${b[1](S)?"on":""}">${b[0]}</span>`).join("")}
  ${certsHtml}<button id="reset" type="button">Reiniciar progreso</button></div></section>`;
  $("#reset").onclick=()=>{ if(confirm("¿Borrar todo tu progreso?")){ S=EMPTY(); save(); show("home"); } };
}

/* ===== Reto final ===== */
function project(){
  $("#main").innerHTML = `<a href="#" class="back" data-view="course">← Volver al curso</a><h2>Reto final: calculadora de promedio</h2>
  <p>Crea un programa que pida 3 notas (válidas de 0 a 10), calcule el promedio y diga si el estudiante aprueba (promedio ≥ 7). Usa todo el curso:</p>
  <div class="card"><b>1. EPS:</b> ¿qué entra, qué se calcula y qué sale?<br><b>2. Pseudocódigo o diagrama</b> de tu solución.<br><b>3. Java:</b> Scanner, variables, do-while para validar y if-else para decidir.<br><b>4. Pruebas:</b> prueba 7, 10, 0 y un valor inválido como 11.</div>
  <textarea placeholder="Escribe aquí tu solución"></textarea>
  <details><summary>Ver solución de referencia</summary><pre>${esc(`Scanner sc = new Scanner(System.in);
double suma = 0;
for (int i = 1; i <= 3; i++) {
  double nota;
  do {
    System.out.print("Nota " + i + " (0 a 10): ");
    nota = sc.nextDouble();
  } while (nota < 0 || nota > 10);
  suma += nota;
}
double prom = suma / 3;
System.out.println("Promedio: " + prom);
if (prom >= 7) System.out.println("Aprobado");
else System.out.println("Reprobado");`)}</pre></details>`;
  document.querySelector("details").ontoggle=e=>{ if(e.target.open) award("project",30); };
}

/* ===== Módulo: lección, error común, ejercicio y quiz ===== */
function module(i){
  const m = MODULES[i];
  $("#main").innerHTML = `<a href="#" class="back" data-view="course">← Volver al curso</a><h2>Módulo ${i+1}: ${m.t}</h2>
  ${m.lesson.map(s=>`<h3>${s.h}</h3><p>${s.p}</p>${s.code?`<pre>${esc(s.code)}</pre>`:""}`).join("")}
  <div class="card warn"><b>Error común:</b> ${m.err}</div>
  <h3>Ejercicio (${m.ex.l})</h3><div class="card"><p>${m.ex.p}</p>
  <textarea placeholder="Escribe tu respuesta aquí"></textarea>
  <details><summary>Ver solución explicada</summary><pre>${esc(m.ex.s)}</pre></details></div>
  <h3>Cuestionario</h3><p class="fb">Responde todas las preguntas correctamente para completar el módulo.</p><div id="quiz"></div>
  <div id="result" class="card" aria-live="polite"></div>${CUR?"":`<p class="fb">Inicia sesión para que tu avance quede guardado. <a class="lnk" href="#" data-view="login">Entrar</a></p>`}`;
  document.querySelector("details").ontoggle=e=>{ if(e.target.open) { award(`ex${i}`,5); } };
  const total = m.quiz.length, result = $("#result");
  let answered = 0, right = 0;
  const setRes = html => { result.innerHTML = html; result.classList.toggle("done", !!S.done[i]); };
  const status = () => setRes(S.done[i] ? `✅ <b>Módulo completado.</b> <button type="button" data-view="course">Volver al curso</button>` : `Contesta las ${total} preguntas para completar el módulo.`);
  const drawQuiz = () => {
    answered = 0; right = 0; status();
    $("#quiz").innerHTML = m.quiz.map((q,k)=>`<div class="card"><b>${q.q}</b>${q.o.map((o,j)=>`<button class="opt" data-k="${k}" data-j="${j}" type="button">${o}</button>`).join("")}<div class="fb"></div></div>`).join("");
    document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
      const k=+b.dataset.k, j=+b.dataset.j, q=m.quiz[k], box=b.parentElement;
      box.querySelectorAll(".opt").forEach(x=>x.disabled=true);
      box.querySelectorAll(".opt")[q.a].classList.add("right");
      if(j!==q.a) b.classList.add("wrong"); else { right++; award(`q${i}-${k}`,10); }
      box.querySelector(".fb").textContent=(j===q.a?"¡Correcto! +10 puntos. ":"Incorrecto. ")+q.e;
      if(++answered < total) return;
      if(right === total){                       // todo bien: el módulo se completa solo
        const first = !S.got[`m${i}`];
        S.done[i] = true; award(`m${i}`,20); save();
        setRes(`🎉 <b>¡Módulo completado!</b>${first?" +20 puntos.":""} <button type="button" data-view="course">Volver al curso</button>${MODULES.every((_,x)=>S.done[x])?`<br>🏆 <b>¡Terminaste todo el curso!</b> <button class="primary" type="button" data-view="certall">Certificado de Java Básico</button>`:""}`);
      } else {
        setRes(`Acertaste ${right} de ${total}. Para completar el módulo necesitas todas correctas. <button id="retry" class="primary" type="button">Reintentar cuestionario</button>`);
        $("#retry").onclick = drawQuiz;
      }
      result.scrollIntoView({block:"nearest"});
    });
  };
  drawQuiz();
}

/* ===== Certificado de Java Básico (solo al completar todo el curso) ===== */
const fmtDate = iso => new Date(iso+"T12:00:00").toLocaleDateString("es",{day:"numeric",month:"long",year:"numeric"});
function cert(){
  const done = Object.keys(S.done).filter(k=>S.done[k]).length;
  if(done < MODULES.length){
    $("#main").innerHTML = `<a href="#" class="back" data-view="course">← Volver al curso</a><h2>Certificado no disponible</h2>
    <p>Lo obtienes al completar los ${MODULES.length} módulos contestando bien todas las preguntas. Llevas ${done} de ${MODULES.length}.</p>`;
    return;
  }
  S.dates = S.dates || {};
  if(!S.dates.all){ S.dates.all = new Date().toISOString().slice(0,10); save(); }   // fecha en que terminaste el curso
  const name = CUR ? USERS[CUR].name : "";
  $("#main").innerHTML = `<a href="#" class="back noprint" data-view="course">← Volver al curso</a>
  <article class="cert">
    <div class="cert-seal">🎓</div>
    <p class="cert-kicker">JavaLearn · Certificado de curso</p>
    <h2 class="cert-title">Java Básico</h2>
    <p class="cert-sub">Se otorga a</p>
    <p class="cert-name"><span id="cn">${esc(name)||"Tu nombre"}</span></p>
    <p class="cert-text">por completar los ${MODULES.length} módulos del curso <b>Java Básico</b>, desde algoritmos y EPS hasta validación y pruebas, contestando correctamente todos los cuestionarios.</p>
    <p class="cert-date">${fmtDate(S.dates.all)}</p>
  </article>
  <div class="noprint cact">
    ${CUR?"":`<label>Tu nombre para el certificado<input id="cname" type="text" maxlength="40" placeholder="Escribe tu nombre"></label>
    <p class="fb">Con una cuenta, tu certificado queda guardado y lleva tu nombre automáticamente. <a class="lnk" href="#" data-view="register">Regístrate</a></p>`}
    <button class="primary" type="button" id="print">🖨 Imprimir / guardar como PDF</button>
  </div>`;
  $("#print").onclick = () => window.print();
  if(!CUR) $("#cname").oninput = e => { $("#cn").textContent = e.target.value.trim() || "Tu nombre"; };
}

/* ===== Editor educativo (resultados simulados) ===== */
function editor(){
  $("#main").innerHTML = `<h2>Editor de código</h2>
  <div class="card warn"><b>Limitación:</b> el navegador no puede ejecutar Java real. Este editor simula solo las líneas System.out.println/print con texto y variables simples. Para ejecutar de verdad usa VS Code con el JDK.</div>
  <textarea id="code">String nombre = "Ana";\nint edad = 19;\nSystem.out.println("Hola " + nombre);\nSystem.out.println("Edad: " + edad);</textarea>
  <p><button id="run" class="primary" type="button">Ejecutar (simulado)</button></p><pre id="out">La salida aparecerá aquí.</pre>`;
  $("#code").value = $("#code").value.replace(/\\n/g,"\n");
  $("#run").onclick=()=>{
    const src=$("#code").value, vars={};
    for(const m of src.matchAll(/(?:int|double|String|boolean|char)\s+(\w+)\s*=\s*([^;]+);/g)) vars[m[1]]=m[2].trim().replace(/^"|"$/g,"");
    let out="";
    for(const m of src.matchAll(/System\.out\.(println|print)\((.*)\);/g)){
      const txt=m[2].split("+").map(p=>{p=p.trim();return /^".*"$/.test(p)?p.slice(1,-1):(p in vars?vars[p]:p);}).join("");
      out+=txt+(m[1]==="println"?"\n":"");
    }
    $("#out").textContent = out || "No se encontró ninguna instrucción de salida que simular.";
  };
}

/* ===== Glosario con buscador ===== */
function glossary(){
  $("#main").innerHTML = `<h2>Glosario</h2><input type="search" id="q" placeholder="Buscar un término…"><div id="terms"></div>`;
  const draw=()=>{
    const q=$("#q").value.toLowerCase();
    const r=Object.entries(GLOSSARY).filter(([k,v])=>(k+v).toLowerCase().includes(q));
    $("#terms").innerHTML = r.map(([k,v])=>`<div class="card"><b>${k}</b><br>${v}</div>`).join("") || "<p>Sin resultados. Prueba con otra palabra.</p>";
  };
  $("#q").oninput=draw; draw();
}

/* ===== Tema oscuro (por defecto) / claro ===== */
function theme(t){ document.documentElement.dataset.theme=t; try{ localStorage.setItem("javalearn-theme",t); }catch(e){} }
$("#themeBtn").onclick=()=>theme(document.documentElement.dataset.theme==="dark"?"light":"dark");
let saved="dark"; try{ saved=localStorage.getItem("javalearn-theme")||"dark"; }catch(e){}
theme(saved); renderAuth(); show("home");
