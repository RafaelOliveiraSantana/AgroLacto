import { dateOfId, currentDate, dateOfBirth, remainingDasys, formaterDate} from "./Dates.js";


//Notes balance
export async function saveNoteBalance(literDay, priceLiter){
    await fetch('http://localhost:3000/balance', {
        method: 'POST',
        headers:{
            'Content-Type': 'application/json'
        },
        body:JSON.stringify({
            id: `B_Note-${dateOfId()}`,
            title: `Leite do(a) ${currentDate()}`,
            literDay,
            priceLiter,
            money: literDay * priceLiter
        })
    })
}

export async function saveNoteReprodution(nameCow, datePregnancy, observation) {
    
    await fetch('http://localhost:3000/reproduction', {
        method:'POST',
        headers:{
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id: `${nameCow}-${dateOfId()}`,
            title: nameCow,
            datePregnancy: formaterDate(datePregnancy),
            dateOfBirth: dateOfBirth(datePregnancy),
            observation,
            remainingDasys: remainingDasys(datePregnancy)
        })
    })
}

export async function saveNoteOthers(title, annotation) {
    await fetch('http://localhost:3000/others', {
        method: 'POST',
        headers:{
            'Content-Type': 'application/json'

        },
        body: JSON.stringify({
            title,
            annotation
        })
    })
}

