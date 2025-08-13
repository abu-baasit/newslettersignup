document.addEventListener('DOMContentLoaded', () => {
    const forms = document.querySelector('#form');
    const displayEmail = document.querySelector('#displayEmail');
    
    forms.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = forms.elements['email'].value;
        //console.log( email);
        window.location.href=`success.html?email=${encodeURIComponent(email)}`;
        displayEmail.textContent = email;
    }) ;
   
});
//success page script
document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const email = params.get("email");
    displayEmail.textContent = email;
});
