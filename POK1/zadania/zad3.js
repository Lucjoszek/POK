// Schemat Leibniza
const leibniz = (n) => {
  let sum = 0
  const errors = []

  for (let k = 0; k < n; k++) {
    sum += 1 / ((4 * k + 1) * (4 * k + 3))

    const approx = 8 * sum

    errors.push(Math.abs(Math.PI - approx))
  }

  return errors
}

// Schemat Eulera
const euler = (n) => {
  let sum = 0
  const errors = []

  for (let k = 1; k <= n; k++) {
    sum += 1 / (k * k)

    const approx = Math.sqrt(6 * sum)

    errors.push(Math.abs(Math.PI - approx))
  }

  return errors
}

// Generowanie strony z wykresem
const generate_chart = async (n, leibniz_err, euler_err) => {
  const labels = Array.from({ length: n }, (_, i) => i + 1)

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Błąd obliczeń liczby pi</title>
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body style="max-width: 900px; margin: 40px auto; font-family: sans-serif;">
  <canvas id="chart"></canvas>
  <script>
    new Chart(document.getElementById('chart'), {
      type: 'line',
      data: {
        labels: ${JSON.stringify(labels)},
        datasets: [
          { label: 'Schemat Leibniza', data: ${JSON.stringify(leibniz_err)}, borderColor: '#2563eb', pointRadius: 0 },
          { label: 'Schemat Eulera', data: ${JSON.stringify(euler_err)}, borderColor: '#dc2626', pointRadius: 0 }
        ]
      },
      options: {
        scales: {
          x: { title: { display: true, text: 'Liczba iteracji (N)' } },
          y: { title: { display: true, text: 'Błąd bezwzględny |pi - pi_N|' } }
        }
      }
    })
  </script>
</body>
</html>`

  await Bun.write('wykres.html', html)

  console.log('Wygenerowano wykres w pliku: wykres.html')
}

const main = async () => {
  const prompt = 'Podaj N: '
  let n = null

  process.stdout.write(prompt)

  for await (const line of console) {
    n = Number(line)

    if (!Number.isInteger(n) || n <= 0) {
      console.log('Podana liczba jest niepoprawna - musi być liczbą całkowitą większą od zera.')

      process.stdout.write(prompt)

      continue
    }

    break
  }

  const leibnizErr = leibniz(n)
  const eulerErr = euler(n)

  console.log(
    `Końcowy błąd dla N = ${n}:\nLeibniz: ${leibnizErr.at(-1)}\nEuler: ${eulerErr.at(-1)}`
  )

  await generate_chart(n, leibnizErr, eulerErr)
}

await main()
