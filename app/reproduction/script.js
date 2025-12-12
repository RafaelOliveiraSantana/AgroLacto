import {NavegationMenu, NavegationFooter} from "../../modules/Navegation.js";
import {saveNoteReprodution} from "../../modules/notesPOST.js";
import {getNoteReprodution } from "../../modules/notesGET.js";
import { createWindowReproduction } from "../../modules/notesPUT.js";
import throwError from "../../modules/throwError.js";
import { windowRemove } from "../../modules/windowsAlerts.js";

//Dados vindo do html
const nameCow = document.getElementById('nameCow')
const datePregnancy = document.getElementById('datePregnancy')
const observationCow = document.getElementById('observationCow')
//Local de exibição das anotações salvas
const notesLocation = document.getElementById('notesLocation')

document.addEventListener('DOMContentLoaded', ()=>{
    //Navegação do menu
    NavegationMenu()
    //Navegação do rodapé
    NavegationFooter()
    //Exebindo as anotações 
    getNoteReprodution(notesLocation)
    //Salavando as anotações
    document.querySelector('.btnAreaNote').addEventListener('click', (ev) => {
        ev.preventDefault() 
        const label_name_error = document.getElementById('label-name-error')
        const label_date_error = document.getElementById('label-date-error')
        if(nameCow.value === ''){
            throwError(nameCow, label_name_error, 'Por favor, preencha este campo 🚨')

        } else if(datePregnancy.value === ''){
            throwError(datePregnancy, label_date_error, 'Por favor, preencha este campo 🚨')

        } else{
            if(observationCow.value === ''){
                observationCow.value = 'Sem observações.'
            }
            saveNoteReprodution(
            nameCow.value, 
            datePregnancy.value, 
            observationCow.value)
        }
    }) 
})
//btn editar
document.addEventListener('click', (ev)=>{
    if(ev.target.classList.contains('btn-edit')){
        const div_main = ev.target.parentNode
        createWindowReproduction(div_main.id)
    }
})
// btn remover
document.addEventListener('click', (ev)=>{
    if(ev.target.classList.contains('btn-remove')){
        const div_main = ev.target.parentNode
        windowRemove('Atenção 🚨', 'Essa ação é irreversível, realmente dejesa conclui-la ?', div_main.id, 2)    }
})
