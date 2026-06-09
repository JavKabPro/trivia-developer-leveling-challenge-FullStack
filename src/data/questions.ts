import type { Question } from '../types/game.types';

export const questionsBank: Question[] = [
  {
    id: 'q1',
    text: '¿Cuál es el resultado de `typeof null` en JavaScript?',
    options: ['"null"', '"object"', '"undefined"'],
    correctAnswerIndex: 1,
    hint: 'Es un bug histórico en JavaScript que nunca se corrigió para mantener compatibilidad.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=JavaScript+Types'
  },
  {
    id: 'q2',
    text: '¿Qué imprimirá este código en Java?',
    codeSnippet: 'int x = 5;\nSystem.out.println(x++ + ++x);',
    options: ['12', '10', '11'],
    correctAnswerIndex: 0,
    hint: 'El primer `x` evalúa a 5 (luego x=6), el segundo evalúa a 7.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=Java+Operators'
  },
  {
    id: 'q3',
    text: 'En C#, ¿cuál es la diferencia principal entre `String` y `StringBuilder`?',
    options: ['String es inmutable, StringBuilder es mutable', 'No hay diferencia, son alias', 'StringBuilder es solo para enteros'],
    correctAnswerIndex: 0,
    hint: 'Si haces muchas concatenaciones, uno de ellos crea múltiples copias en memoria.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=C%23+Strings'
  },
  {
    id: 'q4',
    text: '¿Qué valor retorna la siguiente expresión en JS?',
    codeSnippet: '[] == ![]',
    options: ['true', 'false', 'SyntaxError'],
    correctAnswerIndex: 0,
    hint: 'La conversión implícita juega un rol clave. ![] es false, y false == [] es true.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=JS+Equality'
  },
  {
    id: 'q5',
    text: '¿Cuál es la complejidad temporal de buscar un elemento en un `HashSet` en Java en el caso promedio?',
    options: ['O(n)', 'O(1)', 'O(log n)'],
    correctAnswerIndex: 1,
    hint: 'Los conjuntos basados en hash utilizan una función matemática para encontrar el índice directamente.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=Java+Data+Structures'
  },
  {
    id: 'q6',
    text: 'En C#, ¿para qué se utiliza la palabra clave `yield`?',
    options: ['Para detener la ejecución de un hilo', 'Para crear iteradores personalizados de forma sencilla', 'Para ceder memoria al Garbage Collector'],
    correctAnswerIndex: 1,
    hint: 'Se usa típicamente dentro de métodos que devuelven IEnumerable.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=C%23+Yield'
  },
  {
    id: 'q7',
    text: '¿Qué imprimirá el siguiente código en JS?',
    codeSnippet: 'console.log(0.1 + 0.2 === 0.3);',
    options: ['true', 'false', 'undefined'],
    correctAnswerIndex: 1,
    hint: 'Los números de punto flotante en JavaScript no son perfectamente precisos.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=JS+Math'
  },
  {
    id: 'q8',
    text: '¿Cuál es la forma correcta de heredar una clase en Java?',
    options: ['class A extends B {}', 'class A implements B {}', 'class A inherits B {}'],
    correctAnswerIndex: 0,
    hint: 'La palabra clave empieza con "e".',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=Java+Inheritance'
  },
  {
    id: 'q9',
    text: 'En JS, ¿cómo funciona el hoisting con variables declaradas usando `let`?',
    options: ['Se elevan y se inicializan como undefined', 'No se elevan en absoluto', 'Se elevan pero no se inicializan (Zona Muerta Temporal)'],
    correctAnswerIndex: 2,
    hint: 'A diferencia de var, si intentas usarla antes de la declaración, arrojará un ReferenceError.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=JS+Hoisting'
  },
  {
    id: 'q10',
    text: '¿Qué modificador de acceso en C# permite el acceso desde el mismo ensamblado pero no desde otros?',
    options: ['protected', 'internal', 'private'],
    correctAnswerIndex: 1,
    hint: 'Su nombre significa "interno" al proyecto.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=C%23+Access+Modifiers'
  },
  {
    id: 'q11',
    text: '¿Qué imprime este código JS?',
    codeSnippet: 'setTimeout(() => console.log(1), 0);\nconsole.log(2);',
    options: ['1 luego 2', '2 luego 1', 'Solo 2'],
    correctAnswerIndex: 1,
    hint: 'Recuerda el Event Loop y la cola de tareas (Macrotasks).',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=JS+Event+Loop'
  },
  {
    id: 'q12',
    text: 'En Java, ¿qué método se ejecuta cuando se recolecta basura un objeto? (Obsoleto en versiones recientes)',
    options: ['dispose()', 'finalize()', 'destructor()'],
    correctAnswerIndex: 1,
    hint: 'El método tiene la palabra "final" en él.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=Java+GC'
  },
  {
    id: 'q13',
    text: 'En C#, ¿qué interfaz se debe implementar para poder usar un objeto en un bloque `using`?',
    options: ['IDisposable', 'IClosable', 'IUsing'],
    correctAnswerIndex: 0,
    hint: 'Se relaciona con liberar ("dispose") recursos no manejados.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=C%23+Using+Block'
  },
  {
    id: 'q14',
    text: '¿Cuál de estos métodos de un Array en JS NO muta el array original?',
    options: ['push()', 'splice()', 'map()'],
    correctAnswerIndex: 2,
    hint: 'Este método devuelve un nuevo array transformado, dejando el original intacto.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=JS+Arrays'
  },
  {
    id: 'q15',
    text: 'En Java, ¿qué colección no permite elementos duplicados?',
    options: ['ArrayList', 'Set', 'LinkedList'],
    correctAnswerIndex: 1,
    hint: 'Es una interfaz matemática que representa un grupo de elementos únicos.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=Java+Collections'
  },
  {
    id: 'q16',
    text: 'En C#, los delegados (Delegates) son equivalentes a:',
    options: ['Punteros a funciones seguros', 'Variables globales', 'Clases estáticas'],
    correctAnswerIndex: 0,
    hint: 'Se usan frecuentemente para callbacks y eventos.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=C%23+Delegates'
  },
  {
    id: 'q17',
    text: '¿Qué devuelve `Boolean("false")` en JS?',
    options: ['true', 'false', 'undefined'],
    correctAnswerIndex: 0,
    hint: 'Cualquier string con longitud mayor a 0 es truthy en JS.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=JS+Boolean'
  },
  {
    id: 'q18',
    text: 'En Java, la palabra clave `final` en una clase significa que:',
    options: ['No puede ser instanciada', 'No puede ser heredada', 'Todos sus métodos son privados'],
    correctAnswerIndex: 1,
    hint: 'Es equivalente a `sealed` en C#.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=Java+Final'
  },
  {
    id: 'q19',
    text: '¿Cómo declaras un tipo que acepta null en C#?',
    options: ['int? x', 'nullable int x', 'int! x'],
    correctAnswerIndex: 0,
    hint: 'Se usa un signo de interrogación al final del tipo.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=C%23+Nullable'
  },
  {
    id: 'q20',
    text: 'En JS, las Promesas pueden estar en tres estados: Pending, Fulfilled y...',
    options: ['Rejected', 'Failed', 'Cancelled'],
    correctAnswerIndex: 0,
    hint: 'El estado se activa llamando al segundo parámetro del constructor de la promesa.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=JS+Promises'
  },
  {
    id: 'q21',
    text: '¿Qué patrón de diseño restringe la instanciación de una clase a un solo objeto en Java/C#?',
    options: ['Factory', 'Singleton', 'Observer'],
    correctAnswerIndex: 1,
    hint: 'Su nombre significa "único" o "singular".',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=Design+Patterns'
  },
  {
    id: 'q22',
    text: '¿Qué método HTTP es ideal para actualizar PARCIALMENTE un recurso?',
    options: ['PUT', 'PATCH', 'POST'],
    correctAnswerIndex: 1,
    hint: 'PUT reemplaza todo, mientras que este parchea la información.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=HTTP+Methods'
  },
  {
    id: 'q23',
    text: 'En React, ¿para qué sirve el hook `useMemo`?',
    options: ['Para memorizar funciones callback', 'Para memorizar un valor computado costoso', 'Para crear referencias a elementos del DOM'],
    correctAnswerIndex: 1,
    hint: 'Se utiliza para evitar cálculos complejos en cada renderizado.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=React+Hooks'
  },
  {
    id: 'q24',
    text: '¿Cuál de los siguientes es un principio SOLID?',
    options: ['Open-Closed Principle', 'Object-Class Principle', 'Observer-Client Principle'],
    correctAnswerIndex: 0,
    hint: 'Abierto para extensión, cerrado para modificación.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=SOLID'
  },
  {
    id: 'q25',
    text: '¿Qué significa el operador `??` (Null Coalescing) en C# y JS?',
    options: ['Retorna el lado derecho si el izquierdo es null/undefined', 'Lanza un error si es nulo', 'Compara estrictamente dos valores nulos'],
    correctAnswerIndex: 0,
    hint: 'Es como un "OR" pero solo se activa para nulos, no para falsy.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=Operators'
  },
  {
    id: 'q26',
    text: 'En SQL (usado desde backend JS/Java/C#), ¿qué hace `LEFT JOIN`?',
    options: ['Trae solo los datos en común', 'Trae todo de la tabla izquierda y las coincidencias de la derecha', 'Borra datos de la izquierda'],
    correctAnswerIndex: 1,
    hint: 'Garantiza que la primera tabla mencionada (la izquierda) no pierda ninguna fila.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=SQL+Joins'
  },
  {
    id: 'q27',
    text: '¿Qué excepción se lanza en Java cuando accedes a un índice fuera del arreglo?',
    options: ['NullPointerException', 'IndexOutOfBoundsException', 'ArrayOutOfRangeException'],
    correctAnswerIndex: 1,
    hint: 'Contiene "OutOfBounds".',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=Java+Exceptions'
  },
  {
    id: 'q28',
    text: 'En arquitectura de software MVC, ¿qué significa la "C"?',
    options: ['Component', 'Controller', 'Class'],
    correctAnswerIndex: 1,
    hint: 'El intermediario entre el Modelo y la Vista.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=MVC+Architecture'
  },
  {
    id: 'q29',
    text: '¿Qué característica principal introdujo ES6 (ECMAScript 2015) en JS?',
    options: ['Funciones asíncronas con async/await', 'Variables var', 'Arrow functions (() => {})'],
    correctAnswerIndex: 2,
    hint: 'Sintaxis más corta para funciones anónimas que además hereda el "this" del contexto.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=ES6+Features'
  },
  {
    id: 'q30',
    text: 'En C#, ¿qué estructura se usa para manejar múltiples tareas asíncronas concurrentemente y esperar a todas?',
    options: ['Task.WaitAll()', 'Thread.Sleep()', 'Task.Run()'],
    correctAnswerIndex: 0,
    hint: 'Espera a que "Todas" (All) terminen.',
    imagePlaceholder: 'https://placehold.co/600x200/1E1E2E/A6ACCD?text=C%23+Async'
  }
];
