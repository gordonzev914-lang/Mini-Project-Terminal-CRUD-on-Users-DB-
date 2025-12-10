import readline from "readline-sync"
import { DB } from "./DB.js"
import { nanoid } from 'nanoid'

export function show_all(db) {
    console.table(db.users)
}

export function get_by_id(db) {
    const id = readline.question("enter the users id")
    const the_user = db.users.find((user) => user.id === id);
    console.log(the_user)
}

// function delete_by_id(){
//     const id=readline.question("enter the user id")
//     const result =DB.users.filter((user) =>user.id !==id)   
//         //    return user.role="db"


//     console.table(result);
// }
export function delete_by_id() {
    console.table(DB.users)
    const user_id = readline.question("enter id")
    const result = DB.users.findIndex((user) => user.id === user_id)
    DB.users.splice(result, 1)
    console.table(DB.users)

}

export function update_by_id() {
    console.table(DB.users)
    const user_id = readline.question("enter id")
    const where_to_change = readline.question("enter where to change? ")
    const value_to_change = readline.question("enter a new value")
    let the_user = DB.users.findIndex((user) => user.id === user_id);
    // the_user.where_to_change=value_to_change
    DB.users[the_user][where_to_change] = value_to_change
    console.table(DB.users)
}


export function create_user() {
    const id = nanoid(35)
    let username = readline.question("enter a name ");
    let role = readline.question("enter a role ");
    let user = { id: id, username: username, role: role }
    return user
}

export function user_into_list() {
    let user = create_user();
    DB.users.push(user)
    console.table(DB.users)
}

export function group_by_value() {
    const value = readline.question(" enter a commin name/value for  the search");
    const value_to_group_by = readline.question("enter value ")
    const result = DB.users.filter((user) => user[value_to_group_by] === value)
    console.table(result)
}

export function last_update() {
    DB.lastUpdate = Date.now()
}

export function menu() {
    const users_choice =
        readline.question(
            `
        for full table prees 1
        for a specific user prees 2
        to delete a user prees 3
        to update a user prees 4
        to see all With similar data prees 5
        to create a new user prees 6  
        to exit prees 7 
        `)
    return users_choice
}

export function exit() {
    return menu_flage = false
}
