function update() {
  let money = +document.querySelector('.money').value
  let year = +document.querySelector('.year').value
  let rez=money+money*0.12*year
  document.querySelector('.result').textContent=rez
  console.log(rez);
}
update()

document.querySelector('.money').addEventListener('input',update)

document.querySelector('.year').addEventListener('input',update)