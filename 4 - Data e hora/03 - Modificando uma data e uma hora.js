/*
  Modificando uma data e uma hora.

    Métodos para alterar o ano, mês e dia:
    
      setFullYear, setMonth, setDate
      
    Métodos para modificar a hora:
     
      setHours, setMinutes e setSeconds.
*/

let date = new Date("1979-12-01T20:30:05")

date.setFullYear(2013)
date.setMonth(3)
date.setDate(5)
date.setHours(5)
date.setMinutes(11)
date.setSeconds(2)

console.log(date)
