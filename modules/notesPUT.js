import { dateOfBirth, remainingDasys, formaterDate } from "./Dates.js";
import throwError from "./throwError.js";
//Balance
export function createBalanceWindow(parent, title){
    const main = document.querySelector('main')
    const smoke = document.createElement('div')
    smoke.classList.add('smoke')

    const div_Window = document.createElement('div')
    div_Window.classList.add('div-Window')

    const titleWindow = document.createElement('h4')
    titleWindow.innerText = 'Novas informações.'

    const form = document.createElement('form')
    form.classList.add('form-window')
    
    const label_QuantityLiter = document.createElement('label')
    label_QuantityLiter.classList.add('labels-window')
    label_QuantityLiter.innerText = '| Total de litros: *'

    const input_QuantityLiter = document.createElement('input')
    input_QuantityLiter.type = 'number'
    input_QuantityLiter.classList.add('input-window')
    input_QuantityLiter.id = 'input-QuantityLiter'
   
    const label_liter_error = document.createElement('label')

    const label_PriceLiter = document.createElement('label')
    label_PriceLiter.classList.add('labels-window')
    label_PriceLiter.innerText = '| Preço do litro: *'

    const input_PriceLiter = document.createElement('input')
    input_PriceLiter.type = 'number'
    input_PriceLiter.classList.add('input-window')
    input_PriceLiter.id = 'input-priceLiter'

     const label_price_error = document.createElement('label')

    const btn_Subimit = document.createElement('button')
    btn_Subimit.classList.add('btn-submit')
    btn_Subimit.innerText = 'Enviar'
    btn_Subimit.addEventListener('click', (ev)=>{
        ev.preventDefault()
        if(input_QuantityLiter.value === ''){
            throwError(input_QuantityLiter, label_liter_error, 'Por favor, preencha este campo 🚨')
        } else if (input_PriceLiter.value === ''){
            input_QuantityLiter.classList.remove('input-error')
            label_liter_error.innerText = ''
            throwError(input_PriceLiter, label_price_error, 'Por favor, preencha este campo 🚨')
        } else return notesBalancePUT(parent, title, input_QuantityLiter.value, input_PriceLiter.value)
        
    })

    const btn_cancel = document.createElement('button')
    btn_cancel.classList.add('btn-cancel')
    btn_cancel.innerText = 'Cancelar'
    btn_cancel.addEventListener('click', ()=> {
        div_Window.remove()
        smoke.remove()
    })

    form.append(label_QuantityLiter, input_QuantityLiter, label_liter_error, label_PriceLiter, input_PriceLiter, label_price_error, btn_Subimit, btn_cancel)
    div_Window.append(titleWindow, form)

   smoke.appendChild(div_Window)
   main.appendChild(smoke)
    
}

async function notesBalancePUT(id, title, quantity, price) {
    await fetch(`http://localhost:3000/balance/${id}`, {
        method: 'PUT',
        headers:{
           'Content-Type': 'application/json'
        },
        body:JSON.stringify({
            title,
            literDay: quantity,
            priceLiter: price,
            money: quantity * price
        })
    })
}
//Reproduction
export function createWindowReproduction(parent){
    //Local onde será mostrado a janela
    const main = document.querySelector('main')

    //Div para fazer o efeito de desfocado
    const smoke = document.createElement('div')
    smoke.classList.add('smoke')

    //Window
    const window = document.createElement('div')
    window.classList.add('window')

    //New name cow
    const label_nameCow = document.createElement('label')
    label_nameCow.classList.add('label-window')
    label_nameCow.innerText = '| Novo nome: *'
    
    const input_nameCow = document.createElement('input')
    input_nameCow.classList.add('input-window')
    input_nameCow.id = 'input-nameCow'

    const label_name_error = document.createElement('label')

    //New date Pregnancy
    const label_datePregnancy = document.createElement('label')
    label_datePregnancy.classList.add('label-window')
    label_datePregnancy.innerText = '| Nova data da prenhez: *'

    const input_datePregnancy = document.createElement('input')
    input_datePregnancy.type = 'date'
    input_datePregnancy.classList.add('input-window')
    input_datePregnancy.id = 'newDatePregnancy'

    const label_date_error = document.createElement('label')

    //New observation
    const label_observation = document.createElement('label')
    label_observation.classList.add('label-window')
    label_observation.innerText = '| Nova Observação:'

    const text_Observation = document.createElement('textarea')
    text_Observation.id = 'newObservation'

    //btn submit new data
    const btn_Subimit = document.createElement('button')
    btn_Subimit.classList.add('btn-submit')
    btn_Subimit.innerText = 'Enviar'
    btn_Subimit.addEventListener('click', ()=>{
         if(input_nameCow.value === ''){
            throwError(input_nameCow, label_name_error, 'Por favor, preencha este campo 🚨')
        } else if (input_datePregnancy.value === ''){
            input_nameCow.classList.remove('input-error')
            label_name_error.innerText = ''
            throwError(input_datePregnancy, label_date_error, 'Por favor, preencha este campo 🚨')
        } else {
            if(text_Observation.value === ''){
                 text_Observation.innerText = 'Sem observações.'
                notesReproductionPUT(parent, input_nameCow.value, input_datePregnancy.value, text_Observation.value)
            }
        }
    })
    //btn cancel process
    const btn_cancel = document.createElement('button')
    btn_cancel.classList.add('btn-cancel')
    btn_cancel.innerText = 'Cancelar'
    btn_cancel.addEventListener('click', ()=> {
        smoke.remove()
    })

    window.append(label_nameCow, input_nameCow, label_name_error, label_datePregnancy, input_datePregnancy, label_date_error , label_observation, text_Observation, btn_Subimit, btn_cancel)
    smoke.appendChild(window)
    main.appendChild(smoke)
}

async function notesReproductionPUT(id, nameCow, datePregnancy, observation) {
    await fetch(`http://localhost:3000/reproduction/${id}`, {
        method: 'PUT',
        headers:{
            'Content-Type':' application/json'},
        body: JSON.stringify({
            title: nameCow,
            datePregnancy: formaterDate(datePregnancy),
            dateOfBirth: dateOfBirth(datePregnancy),
            observation,
            remainingDasys: remainingDasys(datePregnancy)
        })
    })
}

export function createWindowOthers(parent){
    //Local onde será mostrado a janela
    const main = document.querySelector('main')

    //Div para fazer o efeito de desfocado
    const smoke = document.createElement('div')
    smoke.classList.add('smoke')

    //Window
    const window = document.createElement('div')
    window.classList.add('window')

    //New title
    const label_newTitle = document.createElement('label')
    label_newTitle.classList.add('label-window')
    label_newTitle.innerText = '| Novo título:'

    const input_newTitle = document.createElement('input')
    input_newTitle.classList.add('input-window')
    input_newTitle.id = 'input-newTitle'

    const label_title_error = document.createElement('label')

    //New annotation
    const label_annotation = document.createElement('label')
    label_annotation.classList.add('label-window')
    label_annotation.innerText = '| Nova Observação:'

    const label_annotation_error = document.createElement('label')

    const text_annotation = document.createElement('textarea')
    text_annotation.id = 'newAnnotation'

    const btn_subimit = document.createElement('button')
    btn_subimit.classList.add('btn-submit')
    btn_subimit.innerText = 'Enviar'

    const btn_cancel = document.createElement('button')
    btn_cancel.classList.add('btn-cancel')
    btn_cancel.innerText = 'Cancelar'

    window.append(label_newTitle, input_newTitle, label_title_error, label_annotation, text_annotation, label_annotation_error, btn_subimit, btn_cancel)
    smoke.appendChild(window)
    main.appendChild(smoke)

    btn_subimit.addEventListener('click', ()=>{
        if(input_newTitle.value === ''){
            throwError(input_newTitle, label_title_error, 'Por favor, preencha este campo 🚨')
        } else if (text_annotation.value === ''){
            input_newTitle.classList.remove('input-error')
            label_title_error.innerText = ''
            throwError(text_annotation, label_annotation_error, 'Por favor, preencha este campo 🚨')   
        } else return notesOthersPUT(parent, input_newTitle.value, text_annotation.value)
    })
    btn_cancel.addEventListener('click',  ()=>{
        main.removeChild(smoke)

    })
}

async function notesOthersPUT(id, newTitle,  newAnnotation) {
    await fetch(`http://localhost:3000/others/${id}`, {
        method: 'PUT',
        headers:{
            'Content-Type':'application/json'},
        body: JSON.stringify({
            id, 
            title: newTitle,
            annotation: newAnnotation
        })
    })
}
