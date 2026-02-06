const cart = []
let totalExpences = 0
let total = 0
let income = 0
document.querySelector('.add-in').addEventListener('click',()=>{
    const inDesc = document.querySelector('.income').value 
    const  inamount = document.querySelector('.inAmount').value
    income+=Number(inamount)
    document.querySelector('.tin').innerHTML=income
    console.log(inamount)
    document.querySelector('.Balance').innerHTML = income-totalExpences
    document.querySelector('.tex').innerHTML = totalExpences
})
document.querySelector('.add-ex').addEventListener('click',()=>{
    let html = ''
    const exDesc = document.querySelector('.desc').value
    const exCat = document.querySelector('select').value
    const exprice = document.querySelector('.price').value
    cart.push({
        desc:exDesc,
        exCat,
        exprice
    })
    cart.forEach(object=>{
        html+= `<tr class="list-obj"><td>${object.desc}</td>
        <td>${object.exCat}</td>
        <td>${object.exprice}</td>
        <td><button data-object-des="${object.desc}" class="delete">delete</button><td>
        </tr>`
    })
    document.querySelector('.list').innerHTML = html
    totalExpences+=Number(exprice)
    document.querySelector('.tex').innerHTML = totalExpences
    document.querySelector('.Balance').innerHTML = income-totalExpences
})

document.querySelector('.clear').addEventListener('click', () => {
  cart.length = 0;         
  totalExpences = 0;
  income = 0;

  document.querySelector('.list').innerHTML = '';

  document.querySelector('.tin').textContent = 0;
  document.querySelector('.tex').textContent = 0;
  document.querySelector('.Balance').textContent = 0;

  document.querySelector('.income').value = '';
  document.querySelector('.inAmount').value = '';
  document.querySelector('.desc').value = '';
  document.querySelector('.price').value = '';
});
document.querySelector('.list').addEventListener('click', (e) => {
  if (!e.target.classList.contains('delete')) return;

  const row = e.target.closest('.list-obj');
  const desc = e.target.dataset.objectDes;

  const index = cart.findIndex(item => item.desc === desc);
  if (index === -1) return;


  totalExpences -= Number(cart[index].exprice);


  cart.splice(index, 1);


  row.remove();

  document.querySelector('.tex').textContent = totalExpences;
  document.querySelector('.Balance').textContent = income - totalExpences;
});
