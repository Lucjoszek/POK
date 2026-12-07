import { det, inv, norm } from 'mathjs'

// Klasyfikacja macierzy
const classify = (matrix) => {
  // Sprawdzenie, czy macierz ma wymiar 3x3
  if (matrix.length !== 3 || matrix.some((row) => row.length !== 3))
    throw new Error('Wymagana jest macierz 3x3')

  // Obliczenie wyznacznika
  const determinant = det(matrix)

  // Jeżeli wyznacznik jest równy zero, macierz jest osobliwa
  if (determinant === 0) {
    return {
      determinant,
      conditionNumber: Infinity,
      classification: 'Singularna',
    }
  }

  let inverseMatrix = null

  // Obliczenie macierzy odwrotnej
  try {
    inverseMatrix = inv(matrix)
  } catch {
    return {
      determinant,
      conditionNumber: Infinity,
      classification: 'Singularna',
    }
  }

  // Obliczenie liczby uwarunkowania
  const conditionNumber = norm(matrix, 'inf') * norm(inverseMatrix, 'inf')

  // Klasyfikacja na podstawie liczby uwarunkowania
  const classification = conditionNumber >= 1000 ? 'Źle uwarunkowana' : 'Dobrze uwarunkowana'

  return {
    determinant,
    conditionNumber,
    classification,
  }
}

// Macierze
const A1 = [
  [1, 2, 3],
  [2, 3, 4],
  [3, 4, 5],
]

const A2 = [
  [2.11, -0.8, 1.72],
  [-1.84, 3.03, 1.29],
  [-1.57, 5.25, 4.3],
]

const A3 = [
  [2, -1, 0],
  [-1, 2, -1],
  [0, -1, 2],
]

const A4 = [
  [4, 3, -1],
  [7, -2, 3],
  [5, -18, 13],
]

const matrices = [A1, A2, A3, A4]

for (const [index, matrix] of matrices.entries()) {
  const result = classify(matrix)

  console.log(`Macierz A${index + 1}`)
  console.log(`Wyznacznik: ${result.determinant}`)
  console.log(`Liczba uwarunkowania: ${result.conditionNumber}`)
  console.log(`Klasyfikacja: ${result.classification}\n`)
}
