
import Toastify from "toastify-js"
import "toastify-js/src/toastify.css"

let toastInstance = null;
export const toastifyHelper = (text, bgColor) => {
    if (toastInstance) {
        toastInstance.hideToast()
    }
    toastInstance = Toastify({
        text: text,
        duration: 4000,
        gravity: "top",
        position: "center",

        style: {
            background: bgColor,
            color: "#fff",
            borderRadius: "12px",
        },
    })
    toastInstance.showToast();
}