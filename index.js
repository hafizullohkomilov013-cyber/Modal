let Wrapper = document.createElement('div')
let Button = document.createElement('button')
let ModalDiv = document.createElement('div')
let ModalHeader = document.createElement('div')
let H3 = document.createElement('h3')
let ModalBody = document.createElement('div')
let MOdalTitle = document.createElement('h2')
let pEl = document.createElement("p")
let Overlay = document.createElement("div")
let XEl = document.createElement("button");

const addHidden = () => {
    ModalDiv.classList.add("hidden")
    Overlay.classList.add("hidden")
}

Wrapper.addEventListener("click" , () => {
    ModalDiv.classList.remove("hidden")
    Overlay.classList.remove("hidden")
    
})

XEl.addEventListener("click", () => {
    addHidden()
})

Overlay.addEventListener("click",  () => {
    addHidden()
})


Button.textContent = "Show Modal"
H3.textContent = "I love BMW ❤️"
MOdalTitle.textContent = "Modal Title"
pEl.textContent =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae libero, mollitia voluptatibus molestiae quo officiis reprehenderit soluta delectus consectetur odio voluptate officia esse sequi nobis voluptas repellat odit tempore quod cum dolorem. Eligendi, inventore fuga facere vel suscipit qui magnam deserunt reiciendis illum omnis recusandae?";

Wrapper.classList.add("wrapper")
Button.classList.add('btn')
Button.classList.add('show-btn')
ModalDiv.classList.add('modal')
ModalDiv.classList.add("hidden")
ModalHeader.classList.add('modal-header')
H3.classList.add("h3")
ModalBody.classList.add("modal-body")
MOdalTitle.classList.add("modal-title")
XEl.classList.add("close-btn");
Overlay.classList.add("overlay")
Overlay.classList.add("hidden")

XEl.innerHTML = `<i class="fa-solid fa-x"></i>`;

Wrapper.prepend(Button)
Wrapper.append(ModalDiv)
ModalDiv.append(ModalHeader)
ModalHeader.append(H3)
ModalHeader.append(XEl)
ModalDiv.append(ModalBody)
ModalBody.append(MOdalTitle)
ModalBody.append(pEl)

document.body.append(Wrapper)
document.body.append(Overlay)


