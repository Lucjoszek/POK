// Interpolacja
const lerp = (y, dt, t) => {
  const i = Math.floor(t / dt)

  if (i === y.length - 1) return y[i]

  const t_i = i * dt

  const pointA = Object.freeze({ x: t_i, y: y[i] })
  const pointN = Object.freeze({ x: t_i + dt, y: y[i + 1] })

  // y_i
  return ((pointN.y - pointA.y) / (pointN.x - pointA.x)) * (t - pointA.x) + pointA.y
}

const find_y = async (y, dt) => {
  const max_t = (y.length - 1) * dt
  const prompt = `Podaj czas t z przedziału [0, ${max_t}] (ujemny czas kończy): `

  process.stdout.write(prompt)

  for await (const line of console) {
    const t = Number(line)

    if (Number.isNaN(t) || t < 0) break

    if (t > max_t) {
      console.log(`Czas poza zakresem [0, ${max_t}]`)
    } else {
      const y_i = lerp(y, dt, t)

      console.log(`Dla t = ${t}, y = ${y_i}`)
    }

    process.stdout.write(prompt)
  }
}

const example_y = [4.4, 2, 11, 21.5, 7.5]
const example_dt = 1

console.log(`Dla t = 2.5, y = ${lerp(example_y, example_dt, 2.5)}`)
console.log(`Dla t = 3.1, y = ${lerp(example_y, example_dt, 3.1)}`)

await find_y(example_y, example_dt)
