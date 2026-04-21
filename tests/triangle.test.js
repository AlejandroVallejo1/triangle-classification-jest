const { clasificarTriangulo } = require('../src/triangle');

// Pruebas unitarias para la funcion clasificarTriangulo.
// Se sigue el principio AAA: primero se preparan los datos (Arrange),
// despues se ejecuta la funcion (Act) y al final se comprueba el resultado (Assert).

describe('clasificarTriangulo — Clases de equivalencia válidas', () => {
  test('Triángulo equilátero (a = b = c)', () => {
    // Preparamos tres lados iguales
    const a = 3, b = 3, c = 3;
    const esperado = 'Equilátero';

    // Llamamos a la funcion con esos lados
    const resultado = clasificarTriangulo(a, b, c);

    // Verificamos que la clasificacion sea la esperada
    expect(resultado).toBe(esperado);
  });

  test('Triángulo isósceles con a === b', () => {
    // Dos lados iguales (a y b) y el tercero distinto
    const a = 5, b = 5, c = 3;
    const esperado = 'Isósceles';

    const resultado = clasificarTriangulo(a, b, c);

    expect(resultado).toBe(esperado);
  });

  test('Triángulo isósceles con b === c', () => {
    // Dos lados iguales al final
    const a = 3, b = 5, c = 5;
    const esperado = 'Isósceles';

    const resultado = clasificarTriangulo(a, b, c);

    expect(resultado).toBe(esperado);
  });

  test('Triángulo isósceles con a === c', () => {
    // Los lados iguales estan en los extremos y el distinto en medio
    const a = 5, b = 3, c = 5;
    const esperado = 'Isósceles';

    const resultado = clasificarTriangulo(a, b, c);

    expect(resultado).toBe(esperado);
  });

  test('Triángulo escaleno (lados distintos)', () => {
    // Triangulo clasico 3-4-5 con los tres lados diferentes
    const a = 3, b = 4, c = 5;
    const esperado = 'Escaleno';

    const resultado = clasificarTriangulo(a, b, c);

    expect(resultado).toBe(esperado);
  });

  test('Triángulo escaleno con lados grandes', () => {
    // Comprobamos que funciona con numeros mas grandes
    const a = 100, b = 150, c = 200;
    const esperado = 'Escaleno';

    const resultado = clasificarTriangulo(a, b, c);

    expect(resultado).toBe(esperado);
  });
});

describe('clasificarTriangulo — Clases de equivalencia inválidas', () => {
  test('Lanza error cuando un lado es 0', () => {
    // Un lado en cero no puede formar un triangulo
    const a = 0, b = 3, c = 3;

    // Guardamos la llamada en una funcion para poder comprobar que lanza error
    const ejecucion = () => clasificarTriangulo(a, b, c);

    expect(ejecucion).toThrow('Longitudes no válidas');
  });

  test('Lanza error cuando todos los lados son 0', () => {
    // Caso limite: ningun lado valido
    const a = 0, b = 0, c = 0;

    const ejecucion = () => clasificarTriangulo(a, b, c);

    expect(ejecucion).toThrow('Longitudes no válidas');
  });

  test('Lanza error cuando un lado es negativo', () => {
    // Los lados negativos no tienen sentido geometrico
    const a = -1, b = 3, c = 3;

    const ejecucion = () => clasificarTriangulo(a, b, c);

    expect(ejecucion).toThrow('Longitudes no válidas');
  });

  test('Lanza error cuando todos los lados son negativos', () => {
    // Los tres lados negativos, debe rechazarse
    const a = -3, b = -3, c = -3;

    const ejecucion = () => clasificarTriangulo(a, b, c);

    expect(ejecucion).toThrow('Longitudes no válidas');
  });

  test('Lanza error cuando se recibe un valor no numérico', () => {
    // Comprobamos que la funcion valida el tipo de dato
    const a = 'tres', b = 3, c = 3;

    const ejecucion = () => clasificarTriangulo(a, b, c);

    expect(ejecucion).toThrow('Longitudes no válidas');
  });

  test('Lanza error cuando se recibe NaN', () => {
    // NaN no es un numero valido aunque sea del tipo number
    const a = NaN, b = 3, c = 3;

    const ejecucion = () => clasificarTriangulo(a, b, c);

    expect(ejecucion).toThrow('Longitudes no válidas');
  });
});

describe('clasificarTriangulo — Condiciones de borde (desigualdad triangular)', () => {
  test('Lanza error cuando a + b === c (triángulo degenerado)', () => {
    // Caso limite de la desigualdad triangular, es un triangulo degenerado
    const a = 1, b = 2, c = 3;

    const ejecucion = () => clasificarTriangulo(a, b, c);

    expect(ejecucion).toThrow('No es un triángulo');
  });

  test('Lanza error cuando a + b < c', () => {
    // Imposible formar un triangulo con estas longitudes
    const a = 1, b = 2, c = 10;

    const ejecucion = () => clasificarTriangulo(a, b, c);

    expect(ejecucion).toThrow('No es un triángulo');
  });

  test('Lanza error cuando a + c === b (lado largo en el medio)', () => {
    // Verificamos que la desigualdad se revisa aunque el lado largo este en medio
    const a = 1, b = 3, c = 2;

    const ejecucion = () => clasificarTriangulo(a, b, c);

    expect(ejecucion).toThrow('No es un triángulo');
  });

  test('Lanza error cuando b + c === a (lado largo en primera posición)', () => {
    // Mismo caso pero con el lado mas largo en la primera posicion
    const a = 3, b = 1, c = 2;

    const ejecucion = () => clasificarTriangulo(a, b, c);

    expect(ejecucion).toThrow('No es un triángulo');
  });

  test('Acepta triángulo válido justo por encima del borde (a + b = c + 1)', () => {
    // Caso limite positivo: apenas cumple la desigualdad triangular
    const a = 2, b = 2, c = 3;
    const esperado = 'Isósceles';

    const resultado = clasificarTriangulo(a, b, c);

    expect(resultado).toBe(esperado);
  });

  test('Acepta triángulo con lados mínimos válidos (1, 1, 1)', () => {
    // Triangulo mas pequeno posible con enteros positivos
    const a = 1, b = 1, c = 1;
    const esperado = 'Equilátero';

    const resultado = clasificarTriangulo(a, b, c);

    expect(resultado).toBe(esperado);
  });
});
