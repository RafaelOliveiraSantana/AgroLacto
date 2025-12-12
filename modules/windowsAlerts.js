import { notesBalanceDELETE, notesReproductionDELETE, notesOthersDELETE } from "./notesDELETE.js"
//aviso
export function windowAlert(textTitle, textAlert){
    const main = document.querySelector('main')

    const smoke = document.createElement('div')
    smoke.classList.add('windowAlert-smoke')

    const div_main = document.createElement('div')
    div_main.classList.add('windowAlert-div')

    const title = document.createElement('h2')
    title.classList.add('windowAlert-title')
    title.innerText = textTitle

    const text = document.createElement('p')
    text.classList.add('windowAlert-text')
    text.innerText = textAlert

    const btn_confirmation = document.createElement('button')
    btn_confirmation.classList.add('windowAlert-btn')
    btn_confirmation.innerText = 'Ok'

    div_main.append(title, text, btn_confirmation)
    smoke.appendChild(div_main)
    main.appendChild(smoke)

    btn_confirmation.addEventListener('click', ()=>{
        main.removeChild(smoke)
    })

}
/*
Options: 
1 = Balance
2 = Reproduction
3 = Others
*/ 
export function windowRemove(textTitle, textAlert, checkBox, option){
     const main = document.querySelector('main')

    const smoke = document.createElement('div')
    smoke.classList.add('windowAlert-smoke')

    const div_main = document.createElement('div')
    div_main.classList.add('windowRemove-div')

    const title = document.createElement('h2')
    title.classList.add('windowRemove-title')
    title.innerText = textTitle

    const text = document.createElement('p')
    text.classList.add('windowRemove-text')
    text.innerText = textAlert

    const btn_confirmation = document.createElement('button')
    btn_confirmation.classList.add('windowRemove-btn-Confirm')
    btn_confirmation.innerText = 'Remover'

    const btn_cancel = document.createElement('button')
    btn_cancel.classList.add('windowRemove-btn-cancel')
    btn_cancel.innerText = 'Cancelar'

    div_main.append(title, text,btn_cancel, btn_confirmation)
    smoke.appendChild(div_main)
    main.appendChild(smoke)

    btn_confirmation.addEventListener('click', ()=> {
        if(option === 1){
            notesBalanceDELETE(checkBox) 
        } else if(option === 2){
            notesReproductionDELETE(checkBox)
        } else if(option === 3){
            notesOthersDELETE(checkBox)
        }
    })

    btn_cancel.addEventListener('click', ()=>{
        main.removeChild(smoke)
    })
}
//remove item