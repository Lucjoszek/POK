import { det, multiply } from 'mathjs'

// Przykłady
const L1 = [
  [1, 0, 0],
  [1, 1, 0],
  [1, 5 / 3, 1],
]

const U1 = [
  [1, 2, 4],
  [0, 3, 21],
  [0, 0, 0],
]

const L2 = [
  [2, 0, 0],
  [-1, 1, 0],
  [1, -3, 1],
]

const U2 = [
  [2, -1, 1],
  [0, 1, -3],
  [0, 0, 1],
]

const main = () => {
  // Mnożenie macierzy L i U
  const A1 = multiply(L1, U1)
  const A2 = multiply(L2, U2)

  // Obliczanie wyznacznika macierzy A
  const detA1 = det(A1)
  const detA2 = det(A2)

  console.log('Przykład 1. \nMacierz A:')
  console.table(A1)
  console.log(`det(A) = ${detA1}\n`)

  console.log('Przykład 2. \nMacierz A:')
  console.table(A2)
  console.log(`det(A) = ${detA2}`)
}

main()
