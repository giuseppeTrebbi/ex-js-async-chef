import dayjs from "dayjs"


async function getChefBirthday(id) {
    let ricetta
    let chef
    try {
        const responseRicetta = await fetch(`https://dummyjson.com/recipes/${id}`)
        ricetta = await responseRicetta.json()
    } catch (error) {
        console.error(error)
        throw new Error(`Non trovo la ricetta con id ${id}`)
    }
    if (ricetta.message) {
        throw new Error(ricetta.message)
    }
    try {
        const responseChef = await fetch(`https://dummyjson.com/users/${ricetta.userId}`)
        chef = await responseChef.json()
    } catch (error) {
        console.error(error)
        throw new Error(`Non trovo lo chef ${ricetta.userId}`)
    }
    if(chef.message) {
        throw new Error(chef.message)
    }
    return chef.birthDate
}
(async () => {
    try {
        const birthday = await getChefBirthday(1)
        console.log("Data di nascita dello chef:", dayjs(birthday).format("DD/MM/YYYY"))
    } catch (error) {
        console.error("Errore:", error.message)
    }
})()
















