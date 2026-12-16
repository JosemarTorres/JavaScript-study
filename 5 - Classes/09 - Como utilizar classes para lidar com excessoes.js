/*
  Como utilizar classes pra lidar com exceções.
*/

let obj = [16]
let index = 300

try {
  if (!obj.includes(16)) {
    throw new Error("O número 16 não existe no array");
  }

  if (index > 99) {
  throw new RangeError("fora do intervalo");
  } 
} catch (error) {
  if (error instanceof TypeError) {
    console.log("metodo não existe");
  }

  else if (error instanceof RangeError) {
    console.log(error.message);
  }

  else {
    console.log("ação não realizada");
  }

}