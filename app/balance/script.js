import {NavegationMenu, NavegationFooter} from "../../modules/Navegation.js";
import throwError from "../../modules/throwError.js";
import {saveNoteBalance} from "../../modules/notesPOST.js";
import { getNotesBalance } from "../../modules/notesGET.js";
import verificationBox from "../../modules/verificationCheckBox.js";
import { createBalanceWindow } from "../../modules/notesPUT.js";
import { windowAlert, windowRemove } from "../../modules/windowsAlerts.js";
import verification from "../../modules/Verification.js";
import { dateOfId } from "../../modules/Dates.js";
//Dados vindo do html.
const notesLocation = document.getElementById('notesLocation')
const literDay = document.getElementById('literDay')
const valueError= document.getElementById('valueError')
const priceLiter = document.getElementById('priceLiter')
const priceError= document.getElementById('priceError')
//Fim

//Chamando as funções quando a página for carregada
document.addEventListener('DOMContentLoaded', ()=>{
    //Navegação do menu
    NavegationMenu()
    //Navegação Rodapé
    NavegationFooter()
    //Adicionado os itens a página chamando-os do banco
    getNotesBalance(notesLocation)
})

//Verificação dos campos do form.
document.querySelector('.btnAreaNote').addEventListener('click', async (ev) => {
    ev.preventDefault()
    const resultVerification = await verification(`B_Note-${dateOfId()}`)
    try{
        if(literDay.value === '' || priceLiter.value === ''){
                
            if (literDay.value === ''){
                throwError(literDay, valueError, 'Preencha este campo 🚨')

            } else if (priceLiter.value === ''){
                literDay.classList.remove('input-error')
                valueError.innerText = ''
                throwError(priceLiter, priceError, 'Preencha este campo 🚨')
            }   
        }
        
        if(resultVerification){
            saveNoteBalance(parseFloat(literDay.value), parseFloat(priceLiter.value))
        } else return  windowAlert('Ops!', 'Você já fez sua anotação de hoje.')          
    } catch(error) {
        console.log(error.message)
    } 
})
//Fim
//Calculando os valores das anotações selecionadas
const A_answer = document.getElementById('A-answer')
document.getElementById('btn-calculate').addEventListener('click', ()=>{
    const checkBox = document.querySelectorAll('.class-checkBox')
        
    A_answer.innerText = verificationBox((checkBox))
})
//Limpando local onde aparcem os valores 
document.getElementById('btn-clean').addEventListener('click', () => A_answer.innerText = '' )

document.getElementById('btn-remover').addEventListener('click', () => {
    const checkBox = document.querySelectorAll('.class-checkBox')
    const checked = Array.from(checkBox).filter((element => element.checked))
    if(checked.length <= 0){
        windowAlert('Ops!', 'Você precisa selcionar pelo menos uma anotação.')
    } else {
         windowRemove('Atenção 🚨', 'Essa ação é irreversível, realmente dejesa conclui-la ?', checkBox, 1)
    }
})
//Opção de motificar alguma anotação.
document.addEventListener('click', (event) => {
  if (event.target.classList.contains('btn-edit')) {
    const div_main = event.target.parentNode
    const title = div_main.querySelector('.title')
    createBalanceWindow(div_main.id, title.innerText)
  }
})
//Fim
    
