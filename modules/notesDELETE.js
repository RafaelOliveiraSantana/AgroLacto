
//Balance
async function notesDELETE(id){
    await fetch(`http://localhost:3000/balance/${id}`, {
        method: 'DELETE'
    })
}

export async function notesBalanceDELETE(box) {
    const arrayBox = Array.from(box)
    const arrayCheckBox = arrayBox.filter((element)=> element.checked)
    arrayCheckBox.forEach((element)=>{
        const div_main = element.parentNode
        notesDELETE(div_main.id)
    })

}
//Reproduction
export async function notesReproductionDELETE(id){

    await fetch(`http://localhost:3000/reproduction/${id}`, {
        method: 'DELETE'
    })
}
//Others
export async function notesOthersDELETE(id){
    await fetch(`http://localhost:3000/others/${id}`, {
        method: 'DELETE'
    })
}