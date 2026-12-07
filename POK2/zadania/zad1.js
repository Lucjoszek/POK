const polyarea = (x, y) => {
  // Sprawdzenie czy obie tablice mają taką samą długość i mają co najmniej 3 wierzchołki
  if (x.length !== y.length || x.length < 3) return

  let doubleArea = 0

  const n = x.length

  for (let i = 0; i < n; i++) {
    // Następny element z tablicy y, który cofa się na początek tablicy
    const next = (i + 1) % n

    doubleArea += x[i] * y[next] - y[i] * x[next]
  }

  return Math.abs(doubleArea) / 2
}

// Trójkąt
const x1 = [0, 5, 0]
const y1 = [0, 1, 3]

// Czworokąt
const x2 = [0, 4, 4, 1]
const y2 = [2, 0, 3, 3]

// Pięciokąt
const x3 = [1, 2, 4, 3, 1]
const y3 = [1, 4, 3, 1, 2]

console.log(`Pole trójkąta: ${polyarea(x1, y1)}`)
console.log(`Pole czworokąta: ${polyarea(x2, y2)}`)
console.log(`Pole pięciokąta: ${polyarea(x3, y3)}`)
