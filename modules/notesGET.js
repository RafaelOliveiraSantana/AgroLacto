import Formater from "./Formater.js";
//Get do balance 
export async function getNotesBalance(notesLocation){
    const result = await fetch('http://localhost:3000/balance').then(res => res.json())
    result.forEach((notesValue)=>{
        const div_main = document.createElement('div')
        div_main.classList.add('div-main')
        div_main.id = notesValue.id

        const div_alfinete = document.createElement('div')
        div_alfinete.classList.add('div-alfinete')

        const checkBox = document.createElement('input')
        checkBox.type = 'checkbox'
        checkBox.value = notesValue.money
        
        checkBox.classList.add('class-checkBox')

        const p_title = document.createElement('p')
        p_title.classList.add('title')
        p_title.innerText = notesValue.title

        const p_liters = document.createElement('p')
        p_liters.classList.add('otherTopics') 
        p_liters.innerText = `Produção do dia: ${notesValue.literDay}l.`

        const p_money = document.createElement('p')
        p_money.classList.add('otherTopics')  
        p_money.innerText = `Total arrecadado: ${Formater(notesValue.money)}.`

        const btn_edit = document.createElement('button')
        btn_edit.classList.add('btn-edit')
        btn_edit.innerText = 'Editar'

        div_main.append(div_alfinete, checkBox, p_title, p_liters, p_money, btn_edit)
        notesLocation.appendChild(div_main)
    });
}


export async function getNoteReprodution(notesLocation){
    
    const result = await fetch('http://localhost:3000/reproduction').then( res => res.json())
    result.forEach((notesValue)=>{
        //Section onde serão add as notes
        
        //corpo da nota
        const div_main = document.createElement('div')
        div_main.id = notesValue.id
        div_main.classList.add('div-main')

        //titulo
        const h3_nameCow = document.createElement('h3')
        h3_nameCow.classList.add('title') 
        h3_nameCow.innerText = `Nome: ${notesValue.title}`
        
        //data da inseminação
        const p_datePregnancy = document.createElement('p')
        p_datePregnancy.classList.add('otherTopics')
        p_datePregnancy.innerText = `Data da inseminação: ${notesValue.datePregnancy}`

        //dias restantes
        const p_remainingDasys = document.createElement('p')
        p_remainingDasys.classList.add('otherTopics')
        p_remainingDasys.innerText = `Dias restantes: ${notesValue.remainingDasys} dias.`
        
        //data prevista
        const p_dateOfBirth = document.createElement('p')
        p_dateOfBirth.classList.add('otherTopics')
        p_dateOfBirth.innerText = `Data prevista: ${notesValue.dateOfBirth}`

        //observações do animal
        const p_observationCow = document.createElement('p')
        p_observationCow.classList.add('otherTopics')

        p_observationCow.innerText = `Observações: ${notesValue.observation}`

        const btn_edit = document.createElement('button')
        btn_edit.classList.add('btn-edit')
        btn_edit.innerText = 'Editar'

        const btn_remove = document.createElement('button')
        btn_remove.classList.add('btn-remove')
        btn_remove.innerText = 'Remover'

        div_main.append(h3_nameCow, p_datePregnancy,p_dateOfBirth, p_remainingDasys, p_observationCow, btn_edit, btn_remove)
        notesLocation.appendChild(div_main)
    })
}
    
//Others
export async function getNoteOthers(notesLocation){
     
    const result = await fetch('http://localhost:3000/others').then(res => res.json())
    result.forEach((notesValue)=>{

        const div_main = document.createElement('div')
        div_main.classList.add('div-main')
        div_main.id = notesValue.id

        const div_buttons = document.createElement('button')
        div_buttons.classList.add('div-buttons')

        const h2_title = document.createElement('h2')
        h2_title.id = 'h2-title'
        h2_title.innerText = notesValue.title

        const p_observations = document.createElement('p')
        p_observations.id = 'p-observations'
        p_observations.innerText = notesValue.annotation

        const btn_edit = document.createElement('button')
        btn_edit.classList.add('btn-edit')
        btn_edit.innerText = 'Editar'

        const btn_remove = document.createElement('button')
        btn_remove.classList.add('btn-remove')
        btn_remove.innerText = 'Remover'

        div_buttons.append(btn_edit, btn_remove)
        div_main.append(h2_title, p_observations, div_buttons)
        notesLocation.appendChild(div_main)
    })
}