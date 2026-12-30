import { PREP_TIME } from './js/menu.js';
const form = document.querySelector('.form');
const list = document.querySelector('.order-log');


const makeOrder = (delay, shouldResolve) => {
  const promis = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve) {
        resolve(delay);
      } else {
        reject(delay);
      }
    }, delay);
  });

  return promis;
};

const addOrderRow = (drink) => {
const listProduct = document.createElement("li");
listProduct.classList.add("row-pending")
listProduct.textContent = `${drink} · у роботі….`

 
 
list.append(listProduct)


return listProduct
 
};

form.addEventListener("submit", (event) =>{
    event.preventDefault();
    const formData = new FormData(form)
    const drink = formData.get("drink")
   const state = formData.get("state")
  const delay = PREP_TIME[drink]
    const shouldResolve =  state === "fulfilled"
    const row = addOrderRow(drink)
    makeOrder(delay, shouldResolve)
    
    .then(resolve =>{
        row.classList.remove("row-pending")
        row.classList.add("row-ok")
        row.textContent = `✅ ${drink} · готове · ${resolve} ms `
    })
     .catch(reject => {
     row.classList.remove("row-pending")
        row.classList.add("row-err")
        row.textContent = `❌ ${drink} · скасовано · ${reject} ms`
  })
  .finally(() => {
    row.textContent += new Date().toLocaleTimeString("uk-UA")
  });
})