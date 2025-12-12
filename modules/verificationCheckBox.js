import Formater from "./Formater.js"
export default function verificationBox(checkBox){
   const arrBox = Array.from(checkBox)
   const arrChecked = arrBox.filter((element) => element.checked).map((element) => parseFloat(element.value))
   if(arrChecked.length === 0) {return 'Nennhuma anotação foi selecionada!'} else {
      const total = arrChecked.reduce( (acum, value) => acum + value, 0)
      return Formater(total)
   }
}

