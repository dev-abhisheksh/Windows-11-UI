let hideTimeOut;

document.addEventListener("DOMContentLoaded", () => {
    const startButton = document.getElementById("startButton")
    const startMenu = document.querySelector(".startMenu")


    startButton.addEventListener("click", () => {
        startMenu.classList.toggle("active")
    })

    addEventListener("click", (e => {
        const isClickedInside = startMenu.contains(e.target) || startButton.contains(e.target)

        if (!isClickedInside) {
            startMenu.classList.remove("active")
        }
    }))
})

const screen = document.querySelector(".screen")
const refreshMenu = document.querySelector(".refreshMenu")

screen.addEventListener("contextmenu", (event) => {
    event.preventDefault()

    const screenRect = screen.getBoundingClientRect()

    const x = event.clientX - screenRect.left;
    const y = event.clientY - screenRect.top

    refreshMenu.style.display = "flex"
    refreshMenu.style.left = `${x}px`
    refreshMenu.style.top = `${y}px`

    clearTimeout(hideTimeOut)

    hideTimeOut = setTimeout(() => {
        refreshMenu.style.display = "none"
    }, 3000);
})

document.addEventListener("click", (event) => {
    if (!refreshMenu.contains(event.target)) {
        clearTimeout(hideTimeOut)
        refreshMenu.style.display = "none"
    }
})

const rmRefresh = document.querySelector(".rmRefresh")
rmRefresh.addEventListener("click", () => {
    refreshMenu.style.display = "none"
})