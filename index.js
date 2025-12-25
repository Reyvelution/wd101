let userform = document.getElementById("user-form")

const retrieveEntries = () => {
    let entries = localStorage.getItem("user-entries")
    if (entries) return entries = JSON.parse(entries)
    else return entries = []
}
let userEntries = retrieveEntries()

const displayEntries = () => {

    /**
     * <table>
     * <tr>
     * <th>Name</th>
     * <th>Email</th>
     * 
     * </tr>
     * <tr>
     * <td>Bob</td>
     * <td>rey@gmail.com</td>
     * </tr>
     */
    const entries = retrieveEntries()
    const tableEntries = entries.map((entry) => {
        const name = `<td class="border px-4 py-2">${entry.name}</td>`
        const email = `<td class="border px-4 py-2">${entry.email}</td>`
        const pass = `<td class="border px-4 py-2">${entry.pass}</td>`
        const dob = `<td class="border px-4 py-2">${entry.dob}</td>`
        const atc = `<td class="border px-4 py-2">${entry.atc}</td>`


        const row = `<tr>${name} ${email} ${pass} ${dob} ${atc}</tr>`

        return row

    }).join("\n")


    const table = `<table class="table-auto w-full"><tr><th class="px-4 py-2">Name</th><th class="px-4 py-2">Email</th><th class="px-4 py-2">Password</th><th class="px-4 py-2">DOB</th><th class="px-4 py-2">Accepted Terms</th></tr>${tableEntries}</table>`
    document.getElementById("user-entries").innerHTML = table



}

const saveUserForm = (event) => {
    event.preventDefault() // cancel submission of form
    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
    const pass = document.getElementById("pass").value
    const dob = document.getElementById("DOB").value
    const atc = document.getElementById("atc").checked

    const entry = { // {name:"Bob" ,value: "x"}
        name, email, pass, dob, atc

    }
    userEntries.push(entry)
    localStorage.setItem("user-entries", JSON.stringify(userEntries)) // values passed as arg should be string key-value pair.Eg [{"name":"Bob","email":"Builder"}]'
    displayEntries()

}
userform.addEventListener('submit', saveUserForm)
displayEntries()

const email = document.getElementById('email')
email.addEventListener('input', () => validateEmail(email))

function validateEmail(element) {
    if (element.validity.typeMismatch) {
        element.setCustomValidity("The email is not in the right format!!!!")
        element.reportValidity()
    }
    else
        element.setCustomValidity('')

}

const DOB = document.getElementById('DOB')
//DOB.addEventListener('change', () => { console.log("DOB clicked") })
DOB.addEventListener('change', () => validateDate(DOB))


function validateDate(date) {
    let year = date.value.substring(0, 4)

    if (Number(year) > 2007 || Number(year) < 1970) {
       // console.log("Invalid age")
        date.setCustomValidity("Age of user should be between 18 and 55")
        date.reportValidity()
    }
    else
        date.setCustomValidity('')

}