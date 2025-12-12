import dayjs from "https://unpkg.com/dayjs@1.11.10/esm/index.js";
import ptBr from "https://unpkg.com/dayjs@1.11.10/esm/locale/pt-br.js";

//Definindo o idioma
dayjs.locale(ptBr)

//Criando uma função para referenciar o dia atual para usar como ID.
export function dateOfId(){
    return dayjs().format('DD-MM-YYYY');
}

//Data atual para o titulo da nota.
export function currentDate(){
    return dayjs().format('dddd, DD [de] MMMM [de] YYYY');
}

//Data em que a vaca vai parir recebendo a data da prenhez, obtida através do input id ='datePregnancy'.
export function dateOfBirth(datePregnancy){
    return dayjs(datePregnancy)
        .add(9, 'month')
        .add(15, 'day')
        .format('dddd, DD [de] MMMM [de] YYYY')
}

//Calculando quantos dias faltam para parir.
export function remainingDasys(datePregnancy){
    const currentday = dayjs()
    const dayOfBirth = dayjs(datePregnancy).add(9, 'month').add(15, 'day')

    return dayOfBirth.diff(currentday, 'day')
}

export function formaterDate(date){
    return dayjs(date).format('DD[/]MM[/]YYYY')
}
