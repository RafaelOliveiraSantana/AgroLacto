export default function Formater(value){
 const formater = Intl.NumberFormat('pt-BR',{
    style:'currency',
    currency:'BRL'
 })

 return formater.format(value)
}

