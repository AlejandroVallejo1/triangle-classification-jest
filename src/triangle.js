// Recibe las longitudes de los tres lados de un triangulo y devuelve
// si es Equilatero, Isosceles o Escaleno. Si los datos no son validos
// o no forman un triangulo, lanza un error.
function clasificarTriangulo(a, b, c) {
  if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c)) {
    throw new Error('Longitudes no válidas');
  }

  if (a <= 0 || b <= 0 || c <= 0) {
    throw new Error('Longitudes no válidas');
  }

  // La suma de dos lados cualquiera debe ser mayor al tercero
  if (a + b <= c || a + c <= b || b + c <= a) {
    throw new Error('No es un triángulo');
  }

  if (a === b && b === c) {
    return 'Equilátero';
  }

  if (a === b || b === c || a === c) {
    return 'Isósceles';
  }

  return 'Escaleno';
}

module.exports = { clasificarTriangulo };
