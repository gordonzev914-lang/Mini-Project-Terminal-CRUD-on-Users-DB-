import { show_all } from "./utilis.js";
import { get_by_id } from "./utilis.js";
import { group_by_value } from "./utilis.js";
import { delete_by_id } from "./utilis.js";
import { create_user } from "./utilis.js";
import { update_by_id } from "./utilis.js";
import { user_into_list } from "./utilis.js";
import { last_update } from "./utilis.js";
import { menu } from "./utilis.js";
import { exit } from "./utilis.js";
import { DB } from "./DB.js";

function run(db) {
    let menu_flage = true
    while (menu_flage === true) {
        const users_choice = menu();
        switch (users_choice) {
            case "1": {
            show_all(db)
            last_update()
                break;
            }
            case "2": {
            get_by_id(db)
            last_update()
                break;
            }
            case "3": {
            delete_by_id()
            last_update()
                break;
            }
            case "4": {
            update_by_id()
            last_update()
                break;
            }
            case "5": {
            group_by_value()
            last_update()
                break;
            }
            case "6": {
            user_into_list()
            last_update()
                break;
            }
            case "7": {
            exit()
                break;
            }



            // default:
            //     break;
        }
    }
}    
console.log(run(DB))
// console.log(get_by_id(DB))