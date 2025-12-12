import {NavegationMenu, NavegationFooter} from "../../modules/Navegation.js";
import {saveNoteOthers} from "../../modules/notesPOST.js";
import { getNoteOthers } from "../../modules/notesGET.js";
import { notesOthersDELETE } from "../../modules/notesDELETE.js";
import { createWindowOthers } from "../../modules/notesPUT.js";
import throwError from "../../modules/throwError.js";
import { windowRemove } from "../../modules/windowsAlerts.js";


const notesLocation = document.getElementById('notesLocation')

document.addEventListener('DOMContentLoaded', ()=>{
    //Navegação do menu
    NavegationMenu()
    //Navegação do rodapé
    NavegationFooter()
    //Exibindo as anotações salvas 
    getNoteOthers(notesLocation)
    //Salvando mais anotações 
    document.querySelector('.btnAreaNote').addEventListener('click', (ev) => {
        ev.preventDefault()  
        const titleNote = document.getElementById('titleNote')
        const title_error = document.getElementById('titleNote-error')

        const anotationOthers = document.getElementById('anotationOthers')
        const annotation_error = document.getElementById('anotation-error')
        if (titleNote.value === ''){
            throwError(titleNote, title_error, 'Por favor, preencha este campo 🚨')
        
        } else if(anotationOthers.value === ''){
            titleNote.classList.remove('input-error')
            title_error.innerText = ''
            throwError(anotationOthers, annotation_error, 'Por favor, preencha este campo 🚨')

        } else return saveNoteOthers(titleNote.value, anotationOthers.value)
       
    }) 
})

//Editar anotação
document.addEventListener('click', (ev)=>{
    if(ev.target.classList.contains('btn-edit')){
        const div_buttons = ev.target.parentNode
        createWindowOthers(div_buttons.parentNode.id)
    }
})
//Remover anotação
document.addEventListener('click', (ev)=>{
    if (ev.target.classList.contains('btn-remove')){
        const div_buttons = ev.target.parentNode
        windowRemove('Atenção 🚨', 'Essa ação é irreversível, realmente dejesa conclui-la ?', div_buttons.parentNode.id, 3)
        
    }
})



