// Obiekt prostej
const line = Object.freeze({
  a: 4,
  b: 1,
  f(x) {
    return this.a * x + this.b
  },
})

const test_line = (min_x, max_x, count, c, epsilon = 1e-9) => {
  let passed = 0

  for (let i = 0; i < count; i++) {
    const x_i = Math.random() * (max_x - min_x) + min_x

    // x_i - c != 0 => x_i != c
    // Jeśli argument x_i będzie nieprawidłowy to losujemy jeszcze raz
    if (x_i === c) {
      i--
      continue
    }

    // Obliczamy współczynnik a_i
    const a_i = (line.f(x_i) - line.f(c)) / (x_i - c)

    // Sprawdzamy czy obliczony współczynnik  a_i jest równy współczynnikowi a (z tolerancją epsilon)
    if (Math.abs(a_i - line.a) < epsilon) {
      ++passed

      console.log(`x = ${x_i.toFixed(4)} \tPOPRAWNE \t${a_i} ≈ ${line.a} (a_i = a)`)
    } else {
      console.log(`x = ${x_i.toFixed(4)} \tNIEPOPRAWNE \t${a_i} != ${line.a} (a_i != a)`)
    }
  }

  console.log(`Uzyskany wynik: ${passed}/${count}`)
}

const c = 2

test_line(0, 10, 100, c)
