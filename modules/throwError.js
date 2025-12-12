export default function throwError(input, label, message){
    input.focus()
    input.classList.add('input-error')

    label.innerText = message
    label.classList.add('label-error')
    throw new Error('Todos os campos prcisam ser preencidos.')
}