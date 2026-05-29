// Next Button

const nextBtns = document.querySelectorAll('.nextBtn');
const step1 = document.querySelector('.step_1');
const step2 = document.querySelector('.step_2');
const step3 = document.querySelector('.step_3');
const step4 = document.querySelector('.step_4');

const bullet1 = document.querySelector('.b-1');
const bullet2 = document.querySelector('.b-2');
const bullet3 = document.querySelector('.b-3');
const bullet4 = document.querySelector('.b-4');
const inputs = document.querySelectorAll('.form-input');

let pageCount = 1;

nextBtns.forEach(nextbtn => {
    nextbtn.addEventListener('click', () => {

         let hasError = false;

    inputs.forEach(input => {

        if(input.value.trim() === ""){

            input.classList.add("red");

            hasError = true;

        }else{

            input.classList.remove("red");

        }

    });

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email.value.trim())){

        emailError.classList.remove('hide');

        email.classList.add('red');

        hasError = true;

    }else{

        emailError.classList.add('hide');

    }

    if(hasError){
        return;
    }

        pageCount++;
        if(pageCount > 4){
            pageCount = 1;
        }

        if(pageCount === 2){
            step1.classList.add('hide')
            step2.classList.remove('hide');
            bullet1.classList.remove('selected');
            bullet2.classList.add('selected');
        }
        else if(pageCount === 3){
            step2.classList.add('hide');
            step3.classList.remove('hide');
            bullet2.classList.remove('selected');
            bullet3.classList.add('selected');
        }
        else if(pageCount === 4){
            step3.classList.add('hide');
            step4.classList.remove('hide');
            bullet3.classList.remove('selected');
            bullet4.classList.add('selected');
        }
        
    })
})


// actice card
const planType = document.querySelector('.type');
const timePeriod = document.querySelector('.time');
const price = document.querySelector('.fee');
const cards = document.querySelectorAll('.card');


cards.forEach(card => {
    card.addEventListener('click', () => {
    cards.forEach(c => {
        c.classList.remove('active');
    })
    card.classList.add('active');

    const cName = card.querySelector('.c-name');
    const cPrice = card.querySelector('.price:not(.hide)');

    planType.innerText = cName.innerText;
    price.innerText = cPrice.innerText;
    
})
})

// Switch 

const switchbtn = document.querySelector('.switch');
const circle = document.querySelector('.circle');
const monthly = document.querySelector('.monthly');
const yearly = document.querySelector('.yearly');
const pmonthly = document.querySelectorAll('.p-monthly');
const pyearly = document.querySelectorAll('.p-yearly');
const free = document.querySelectorAll(".free");
const tMonth = document.querySelector(".per");

switchbtn.addEventListener('click', () => {
    circle.classList.toggle('left')
    if(circle.classList.contains('left')){
        monthly.classList.remove('blue');
        yearly.classList.add('blue');
        timePeriod.innerText = "(Yearly)";
        tMonth.innerText = "(per year)";
    }
    else{
        yearly.classList.remove('blue');
        monthly.classList.add('blue');
        timePeriod.innerText = "(Monthly)";
        tMonth.innerText = "(per month)";
    }
    pmonthly.forEach(pm => {
    if(circle.classList.contains('left')){
       pm.classList.add("hide");
    }
    else{
        pm.classList.remove('hide');
    }
    })
    pyearly.forEach(py => {
    if(circle.classList.contains('left')){
       py.classList.remove("hide");
    }
    else{
        py.classList.add('hide');
    }
    })
    free.forEach(pf => {
    if(circle.classList.contains('left')){
       pf.classList.remove("hide");
    }
    else{
        pf.classList.add('hide');
    }
    })
})


// Back

const backBtns = document.querySelectorAll('.go-back');

backBtns.forEach(back => {
    back.addEventListener('click', () => {
    pageCount--;

    if(pageCount < 0){
        pageCount = 4;
    }

    if(pageCount === 1){
        step1.classList.remove('hide');
        step2.classList.add('hide');
        step3.classList.add('hide');
        step4.classList.add('hide');

        bullet1.classList.add('selected');
        bullet2.classList.remove('selected');
        bullet3.classList.remove('selected');
        bullet4.classList.remove('selected');
    }
    else if(pageCount === 2){
        step1.classList.add('hide');
        step2.classList.remove('hide');
        step3.classList.add('hide');
        step4.classList.add('hide');

        bullet1.classList.remove('selected');
        bullet2.classList.add('selected');
        bullet3.classList.remove('selected');
        bullet4.classList.remove('selected');
    }
    else if(pageCount === 3){
        step1.classList.add('hide');
        step2.classList.add('hide');
        step3.classList.remove('hide');
        step4.classList.add('hide');

        bullet1.classList.remove('selected');
        bullet2.classList.remove('selected');
        bullet3.classList.add('selected');
        bullet4.classList.remove('selected');
    }

    else if(pageCount === 4){
        step1.classList.add('hide');
        step2.classList.add('hide');
        step3.classList.remove('hide');
        step4.classList.add('hide');

        bullet1.classList.remove('selected');
        bullet2.classList.remove('selected');
        bullet3.classList.remove('selected');
        bullet4.classList.add('selected');
    }

})
})


// Add-ons

const checkBox1 = document.querySelector('.c-1');
const checkBox2 = document.querySelector('.c-2');
const checkBox3 = document.querySelector('.c-3');
const addOn1 = document.querySelector('.addon-1');
const addOn2 = document.querySelector('.addon-2');
const addOn3 = document.querySelector('.addon-3');
const extraType1 = document.querySelector('.n1');
const extraFee1 = document.querySelector('.e1');
const extraType2 = document.querySelector('.n2');
const extraFee2 = document.querySelector('.e2');
const extraType3 = document.querySelector('.n3');
const extraFee3 = document.querySelector('.e3');
const checkcontainer = document.querySelectorAll('.check');
const checkbox = document.querySelectorAll('.check-box');

checkBox1.addEventListener('click', () => {

    if(checkBox1.checked){

        const checkH1 = addOn1.querySelector('.check-heading');
        const checkD1 = addOn1.querySelector('.check-price:not(.hide)');

        extraType1.innerText = checkH1.innerText;
        extraFee1.innerText = checkD1.innerText;

        addOn1.classList.add('checked');

    }else{

        addOn1.classList.remove('checked');

        extraType1.innerText = '';
        extraFee1.innerText = '';

    }
   updateTotal();
});
checkBox2.addEventListener('click', () => {

    if(checkBox2.checked){

        const checkH2 = addOn2.querySelector('.check-heading');
        const checkD2 = addOn2.querySelector('.check-price:not(.hide)');

        extraType2.innerText = checkH2.innerText;
        extraFee2.innerText = checkD2.innerText;

        addOn2.classList.add('checked');

    }else{

        addOn2.classList.remove('checked');

        extraType2.innerText = '';
        extraFee2.innerText = '';

    }
   updateTotal();
    
});

checkBox3.addEventListener('click', () => {

    if(checkBox3.checked){

        const checkH3 = addOn3.querySelector('.check-heading');
        const checkD3 = addOn3.querySelector('.check-price:not(.hide)');

        extraType3.innerText = checkH3.innerText;
        extraFee3.innerText = checkD3.innerText;

        addOn3.classList.add('checked');

    }else{

        addOn3.classList.remove('checked');

        extraType3.innerText = '';
        extraFee3.innerText = '';

    }
   updateTotal();
    
});

// summary

const totalPrice = document.querySelector('.total-p');
function updateTotal(){

    const fee = Number(price.innerText.replace(/[^0-9]/g, '')) || 0;

    const fee1 = Number(extraFee1.innerText.replace(/[^0-9]/g, '')) || 0;

    const fee2 = Number(extraFee2.innerText.replace(/[^0-9]/g, '')) || 0;

    const fee3 = Number(extraFee3.innerText.replace(/[^0-9]/g, '')) || 0;

    const totalSum = fee1 + fee2 + fee3 + fee;

    totalPrice.innerText = `$${totalSum}/mo`;

}

// form validation

const name = document.querySelector('#name');
const email = document.querySelector('#email');
const phone = document.querySelector('#phone');
const errors = document.querySelectorAll('.error');
const formBtn = document.querySelector(".form-btn");
const emailError = document.querySelector('.invalid');

inputs.forEach(input => {
    formBtn.addEventListener('click', () => {
        if(input.value.trim() === ""){
        input.classList.add("red");
        errors.forEach(e => {
            e.classList.remove('hide');
        })
    }else{
     input.classList.remove("red");
        errors.forEach(e => {
            e.classList.add('hide');
        })   
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(emailPattern.test(email.value.trim())){
       emailError.classList.remove('hide');
    }else{
        emailError.classList.add('hide');
    }
    })
    
})


const complete = document.querySelector('.completebtn');
const completePage = document.querySelector('.completed-page');

complete.addEventListener('click', () => {
    completePage.classList.remove('none');
    step4.classList.add('hide');
})