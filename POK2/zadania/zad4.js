import { multiply, lusolve } from 'mathjs'

const L = [
  [1, 0, 0],
  [3 / 2, 1, 0],
  [1 / 2, 11 / 13, 1],
]

const U = [
  [2, -3, -1],
  [0, 13 / 2, -7 / 2],
  [0, 0, 32 / 13],
]

const b = [1, -1, 2]

const main = () => {
  // Mnożenie macierzy L * U
  const A = multiply(L, U)

  // Rozwiązanie układu Ax = b
  const x = lusolve(A, b)

  console.log('Macierz A:')
  console.table(A)
  console.log('Wektor b:')
  console.table(b)
  console.log('Ax = b:')
  console.table(x)
}

main()
