"use strict";

/** Localize the cumulative Python curriculum as one evolving adventure game. */
const GAME_STAGE_TITLES = [
  "Crea la carpeta del videojuego",
  "Muestra la pantalla de inicio",
  "Guarda las primeras estrellas",
  "Pregunta cuántas estrellas encontró el jugador",
  "Valida el puntaje de la ronda",
  "Suma las estrellas de varios cofres",
  "Crea una regla reutilizable",
  "Conserva solo recompensas válidas",
  "Nombra cada lugar descubierto",
  "Normaliza el nombre del lugar",
  "Responde a una entrada incorrecta",
  "Prueba los límites del juego",
  "Divide el videojuego en módulos",
  "Guarda y recupera la partida",
  "Exporta la tabla de puntuaciones",
  "Crea una copia de la partida",
  "Prueba también las jugadas inválidas",
  "Construye el marcador",
  "Define el contrato del marcador",
  "Busca un lugar visitado",
  "Fecha el informe de la partida",
  "Muestra el puntaje con formato",
  "Migra la partida a SQLite",
  "Guarda una ronda completa o ninguna",
  "Controla el juego desde la terminal",
  "Prepara el marcador como JSON",
  "Publica el marcador en el navegador",
  "Busca sin cambiar la partida",
  "Prueba la aventura completa",
  "Respalda la base de datos",
  "Ensaya la recuperación de la partida",
  "Entrega y presenta tu videojuego"
];

/** Questions that verify the exact concept introduced by each game stage. */
const GAME_STAGE_QUIZZES = [
  ["¿Dónde debes guardar los archivos de las 32 etapas?", ["En la misma carpeta `star-quest`.", "En una carpeta nueva por lección.", "Dentro del navegador."], 0, "Todas las etapas mejoran el mismo proyecto acumulativo."],
  ["¿Qué archivo inicia esta versión del juego?", ["`app.py`.", "`labels.py` por sí solo.", "`records.json`."], 0, "`app.py` importa los textos necesarios y ejecuta la versión actual."],
  ["¿Para qué sirve una variable como `cents`?", ["Para guardar un valor que el programa puede reutilizar.", "Para instalar Python.", "Para cerrar la terminal."], 0, "Una variable pone un nombre claro a un valor del juego."],
  ["¿Qué hace `int(input())`?", ["Lee texto del jugador y lo convierte en entero.", "Guarda automáticamente la partida.", "Crea una lista vacía."], 0, "`input` lee texto e `int` intenta convertirlo en número entero."],
  ["¿Qué comprueba `1 <= cents <= 10000`?", ["Que el puntaje esté dentro de ambos límites.", "Que el texto tenga diez letras.", "Que existan diez mil archivos."], 0, "La comparación encadenada incluye el límite inferior y el superior."],
  ["¿Por qué el total empieza en cero antes del ciclo?", ["Porque todavía no se ha sumado ninguna recompensa.", "Porque cero termina siempre el programa.", "Porque `for` solo acepta cero."], 0, "El acumulador representa el total obtenido hasta ese momento."],
  ["¿Qué permite hacer una función?", ["Reutilizar una regla con distintos valores.", "Evitar guardar los archivos.", "Convertir Python en otro lenguaje."], 0, "La función reúne una regla con nombre y devuelve su resultado."],
  ["¿Qué hace `append` en la lista de recompensas?", ["Agrega un elemento al final.", "Ordena la lista alfabéticamente.", "Borra el primer elemento."], 0, "`append` conserva cada recompensa aceptada para usarla después."],
  ["¿Por qué conviene un diccionario para un descubrimiento?", ["Relaciona nombres de campos con sus valores.", "Solo puede guardar un número.", "Ejecuta comandos de la terminal."], 0, "Las claves `label` y `amount` describen cada parte del descubrimiento."],
  ["¿Qué elimina `strip()` del nombre de un lugar?", ["Los espacios de los extremos.", "Todas las vocales.", "Los datos guardados."], 0, "Normalizar la entrada evita nombres distintos por espacios accidentales."],
  ["¿Qué error esperado maneja esta etapa?", ["`ValueError` al convertir o validar la entrada.", "Cualquier error sin distinguirlo.", "Un error de conexión a internet."], 0, "El juego responde solamente al fallo de entrada que sabe explicar."],
  ["¿Qué indica un `AssertionError` en estas comprobaciones?", ["Que una regla produjo un resultado diferente al esperado.", "Que Python no está instalado.", "Que el jugador ganó."], 0, "Cada `assert` protege un ejemplo concreto del contrato."],
  ["¿Cómo importa `app.py` una función de `domain.py`?", ["Con `from domain import ...`.", "Abriendo el archivo con el navegador.", "Copiando la función en cada archivo."], 0, "Los módulos permiten separar responsabilidades y reutilizar código."],
  ["¿Qué permite `records.json` en esta versión?", ["Recuperar la partida después de cerrar el programa.", "Dibujar el mapa automáticamente.", "Instalar dependencias."], 0, "El archivo conserva los descubrimientos entre ejecuciones."],
  ["¿Qué representa la primera fila de `report.csv`?", ["Los nombres de las columnas.", "El total del juego.", "Un error de sintaxis."], 0, "El encabezado explica qué significa cada columna del informe."],
  ["¿Por qué la copia usa un nombre con fecha y hora?", ["Para conservar varias versiones sin reemplazarlas.", "Para aumentar el puntaje.", "Para que Python lea más rápido."], 0, "Un nombre único permite elegir una copia anterior cuando sea necesario."],
  ["¿Qué debe ocurrir con una jugada inválida en la prueba?", ["Debe rechazarse sin guardarse.", "Debe convertirse siempre en cero.", "Debe borrar las pruebas anteriores."], 0, "La prueba confirma tanto los casos válidos como los rechazos esperados."],
  ["¿Qué reúne `Summary`?", ["La cantidad de descubrimientos y su puntaje total.", "La contraseña del jugador.", "Los comandos de PowerShell."], 0, "La ficha mantiene relacionados los dos valores del marcador."],
  ["¿Qué aporta `-> Summary` a la función?", ["Documenta el tipo de resultado esperado.", "Ejecuta la función dos veces.", "Guarda el resultado en SQLite."], 0, "La anotación ayuda a personas y herramientas a entender el contrato."],
  ["¿Por qué se usa `casefold()` al buscar?", ["Para comparar sin depender de mayúsculas y minúsculas.", "Para ordenar por fecha.", "Para convertir el texto en número."], 0, "La búsqueda encuentra el mismo lugar aunque cambie la capitalización."],
  ["¿Qué formato produce `date.today().isoformat()`?", ["Una fecha ordenada como año-mes-día.", "Una hora sin fecha.", "Un número aleatorio."], 0, "El formato ISO es estable y fácil de comparar o guardar."],
  ["¿Por qué el juego conserva enteros y usa `Decimal` al mostrar?", ["Para sumar con precisión y presentar unidades con decimales.", "Para ocultar el puntaje.", "Para reemplazar las pruebas."], 0, "Los enteros evitan pérdidas y `Decimal` controla la presentación."],
  ["¿Por qué la consulta SQL usa parámetros?", ["Para separar los valores de la instrucción SQL.", "Para ejecutar cualquier texto como SQL.", "Para evitar crear la tabla."], 0, "Los parámetros protegen la consulta y representan los valores correctamente."],
  ["¿Qué garantiza una transacción al guardar una ronda?", ["Que se guarda el grupo completo o no se guarda nada.", "Que cada fila usa otra base.", "Que nunca puede ocurrir un error."], 0, "Si una fila falla, la transacción revierte todos los cambios del grupo."],
  ["¿Qué decide el primer argumento de `app.py`?", ["La acción `add`, `list` o `total`.", "La versión de Python.", "El nombre de la base de datos."], 0, "La CLI dirige cada orden hacia una operación concreta del juego."],
  ["¿Para qué sirve `json.dumps` en el marcador?", ["Para convertir los datos en texto JSON.", "Para sumar las estrellas.", "Para abrir el navegador."], 0, "JSON permite que otro programa interprete el marcador."],
  ["¿Qué devuelve `GET /summary`?", ["El marcador actual en JSON.", "Todos los archivos del equipo.", "Una página publicada en internet."], 0, "El servidor local consulta la partida y responde con su resumen."],
  ["¿Qué debe cambiar una búsqueda de solo lectura?", ["Nada en la partida guardada.", "El total de estrellas.", "La fecha de todas las filas."], 0, "Buscar consulta información; no debe alterar el historial."],
  ["¿Por qué la prueba integral usa una carpeta temporal?", ["Para no mezclar sus datos con la partida real.", "Para esconder los errores.", "Para evitar ejecutar SQLite."], 0, "El entorno aislado hace que la prueba sea repetible y segura."],
  ["¿Qué comprueba el respaldo de SQLite?", ["Que original y copia contienen la misma cantidad de filas.", "Que ambos archivos tienen otro nombre solamente.", "Que se borró la base original."], 0, "La verificación aporta evidencia de que la copia contiene los datos."],
  ["¿Cómo se ensaya una recuperación sin arriesgar la partida?", ["Leyendo y comprobando la copia, sin reemplazar el original.", "Borrando primero la base original.", "Cambiando todos los puntajes a cero."], 0, "Una restauración segura se valida antes de tocar los datos reales."],
  ["¿Qué demuestra que el videojuego está listo para entregarse?", ["Que se ejecuta, conserva datos y supera sus comprobaciones.", "Que el archivo tiene muchas líneas.", "Que solo funciona una vez."], 0, "La entrega necesita evidencia reproducible, no solo una descripción." ]
];

/** Vocabulary corrections for stages whose original lesson topic no longer matches the game. */
const GAME_STAGE_TERMS = {
  9: [["Diccionario", "Colección de parejas clave y valor."], ["Clave", "Nombre con el que se recupera un campo."], ["Descubrimiento", "Lugar y recompensa guardados como una sola ficha."]],
  26: [["JSON", "Formato de texto para intercambiar datos estructurados."], ["Serializar", "Convertir datos del programa en un formato que puede guardarse o enviarse."], ["Instantánea", "Representación del marcador en un momento concreto."]],
  28: [["Búsqueda", "Consulta que localiza coincidencias sin cambiar los datos."], ["Normalización", "Preparación del texto para compararlo de forma consistente."], ["Solo lectura", "Operación que consulta y no modifica la partida."]],
  30: [["Respaldo", "Copia recuperable de la base de datos."], ["Consistencia", "Estado en el que todos los datos de la copia pertenecen al mismo momento."], ["Verificación", "Comprobación de que la copia contiene lo esperado."]],
  31: [["Recuperación", "Proceso de leer una copia para restaurar información."], ["Integridad", "Condición de datos completos y válidos."], ["Ensayo", "Prueba segura realizada antes de una recuperación real."]]
};

/** Reference corrections for stages repurposed from the previous curriculum. */
const GAME_STAGE_REFERENCES = {
  16: ["paths"],
  26: ["json"],
  27: ["http", "fastapi", "body"],
  28: ["strings"],
  29: ["tests"],
  30: ["sqlite"],
  31: ["sqlite", "paths"]
};

/** Replace the former bookkeeping vocabulary inside localized project values. */
function gameLanguage(value) {
  if (typeof value === "string") {
    return value
      .replaceAll("Mi libro de gastos", "La aventura de las estrellas")
      .replaceAll("mi libro de gastos", "mi aventura de estrellas")
      .replaceAll("expense-book", "star-quest")
      .replaceAll("Pasaje", "Cueva")
      .replaceAll("pasaje", "cueva")
      .replaceAll("Almuerzo", "Bosque")
      .replaceAll("almuerzo", "bosque")
      .replaceAll("expenses.db", "stars.db")
      .replaceAll("saved expenses", "saved stars")
      .replaceAll("practice ledger", "game progress")
      .replaceAll("Create the ledger", "Create game storage")
      .replaceAll("gastos", "hallazgos")
      .replaceAll("gasto", "hallazgo")
      .replaceAll("importe", "puntaje")
      .replaceAll("registro", "descubrimiento");
  }
  if (Array.isArray(value)) {
    const localizedItems = [];
    for (const item of value) localizedItems.push(gameLanguage(item));
    return localizedItems;
  }
  if (value && typeof value === "object") {
    const localizedObject = {};
    for (const key of Object.keys(value)) localizedObject[key] = gameLanguage(value[key]);
    return localizedObject;
  }
  return value;
}

/** Choose the complete changed file that best represents one project stage. */
function stageSource(stage) {
  const names = Object.keys(stage.files);
  const preferredName = names.includes("app.py") ? "app.py" : names[0];
  return { name: preferredName, source: stage.files[preferredName] };
}

/** Turn every lesson into instructions for the matching stage of the same game. */
function alignLessonsWithGame() {
  window.PROJECT_PATH = gameLanguage(window.PROJECT_PATH);
  const path = window.PROJECT_PATH;
  path.title = "La aventura de las estrellas";
  path.folder = "star-quest";
  path.intro = "Construye un videojuego de aventura desde una carpeta vacía. Cada lección modifica la misma partida: primero reúnes estrellas y luego agregas reglas, guardado, pruebas, una base de datos, respaldos y un marcador que puede abrirse en el navegador.";
  path.action = "Actualiza estos archivos dentro de `star-quest`. Conserva todos los archivos de las etapas anteriores: estás mejorando el mismo videojuego, no empezando otro ejercicio.";
  path.expected = "Lo que debe producir esta versión del videojuego";
  path.steps[0].guide = "Crea una carpeta llamada `star-quest` y ábrela en tu editor. Dentro crea exactamente `labels.py` y `app.py` con el contenido mostrado. Esta será la única carpeta de trabajo durante las 32 lecciones.";
  for (let index = 0; index < path.steps.length; index += 1) {
    const stage = path.steps[index];
    const lesson = window.COURSE_CONTENT.lessons[index];
    const example = stageSource(stage);
    stage.title = GAME_STAGE_TITLES[index];
    lesson.title = stage.title;
    lesson.quiz = {
      question: GAME_STAGE_QUIZZES[index][0],
      options: GAME_STAGE_QUIZZES[index][1],
      correct: GAME_STAGE_QUIZZES[index][2],
      explanation: GAME_STAGE_QUIZZES[index][3]
    };
    if (GAME_STAGE_TERMS[index + 1]) lesson.terms = GAME_STAGE_TERMS[index + 1];
    if (GAME_STAGE_REFERENCES[index + 1]) lesson.references = GAME_STAGE_REFERENCES[index + 1];
    delete lesson.troubleshooting;
    lesson.minutes = 70;
    lesson.objectives = [
      "Mejorar la versión actual de `" + path.folder + "` sin crear un ejercicio separado.",
      "Comprender la idea de Python que hace posible esta mejora.",
      "Ejecutar el videojuego y comprobar el resultado antes de continuar."
    ];
    lesson.plain = "En esta lección trabajarás únicamente en " + path.title + ". Abre la misma carpeta de la etapa anterior, cambia los archivos indicados y prueba la nueva versión. El fragmento de práctica pertenece al videojuego que estás construyendo.";
    lesson.concepts = [
      stage.guide,
      path.notes[index],
      "Una mejora pequeña y comprobable es una versión nueva del mismo software. Conserva lo que ya funciona, cambia solo lo indicado y compara el resultado real con el esperado."
    ];
    lesson.code = example.source.split("\n").filter(Boolean).slice(0, 4).join("\n");
    lesson.fullCode = example.source;
    lesson.run = { command: stage.command, output: stage.output + "\n", answers: stage.input ? [stage.input] : [] };
    lesson.walkthrough = [
      "Edita `" + example.name + "` dentro de `" + path.folder + "`; no crees una carpeta de práctica aparte.",
      "Relaciona cada línea nueva con la mejora descrita en esta etapa.",
      "Guarda, ejecuta `" + stage.command + "` y compara toda la salida."
    ];
    lesson.exercises = [
      ["Completa la etapa " + (index + 1) + " en tu copia de `" + path.folder + "`.", "Cambia únicamente los archivos mostrados y conserva los demás.", "La versión termina cuando `" + stage.command + "` produce la salida documentada."],
      ["Personaliza un nombre, lugar o recompensa de esta versión sin romper su regla principal.", "Haz un solo cambio y vuelve a ejecutar antes de hacer otro.", "Tu versión personalizada debe seguir ejecutándose sin errores y conservar la conducta aprendida."],
      ["Explica en una frase qué podía hacer el juego antes y qué puede hacer ahora.", "Compara esta etapa con la anterior.", "Una buena explicación nombra la mejora y la evidencia que observaste al ejecutarla."]
    ];
    lesson.mistakes = [
      "Crear otro archivo de ejemplo y dejar sin actualizar el videojuego.",
      "Avanzar sin guardar o sin comprobar la salida de esta versión."
    ];
    lesson.mastery = [
      "Actualicé los archivos de esta etapa en el mismo proyecto.",
      "Ejecuté el videojuego y obtuve el resultado esperado.",
      "Puedo explicar qué mejora incorporé y por qué funciona."
    ];
  }
}

alignLessonsWithGame();
