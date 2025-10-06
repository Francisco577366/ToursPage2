import "@babel/polyfill";
import $j66Si$axios from "axios";


/* eslint-disable */ const $bda9f429083054e3$export$516836c6a9dfc573 = ()=>{
    const el = document.querySelector('.alert');
    if (el) el.parentElement.removeChild(el);
};
const $bda9f429083054e3$export$de026b00723010c1 = (type, msg, time = 7)=>{
    $bda9f429083054e3$export$516836c6a9dfc573();
    const markup = `<div class="alert alert--${type}">${msg}</div>`;
    document.querySelector('body').insertAdjacentHTML('afterbegin', markup);
    window.setTimeout($bda9f429083054e3$export$516836c6a9dfc573, time * 1000);
};




const $347b0b75ef7458a8$export$66791fb2cfeec3e = async (email)=>{
    const disableButton = document.getElementById('recoverBtn');
    if (disableButton) disableButton.disabled = true;
    try {
        const res = await (0, $j66Si$axios)({
            method: 'POST',
            url: '/api/v1/users/forgotPassword',
            data: email
        });
        if (res.data.status === 'success') {
            (0, $bda9f429083054e3$export$de026b00723010c1)('success', 'Your email has been sent. Please wait 60 seconds.');
            setTimeout(()=>{
                if (disableButton) disableButton.disabled = false;
                console.log("Bot\xf3n reactivado despu\xe9s de 60 segundos");
            }, 60000);
        }
    } catch (err) {
        const message = err?.response?.data?.message || err?.message || 'Request failed';
        (0, $bda9f429083054e3$export$de026b00723010c1)('error', message);
        if (disableButton) disableButton.disabled = false;
    }
};
const $347b0b75ef7458a8$export$4f6a6a61ca2ea38 = async (password, passwordReset)=>{
    const token = window.location.pathname.split('/').pop();
    const disableButton = document.getElementById('submitBtn');
    if (disableButton) disableButton.disabled = true;
    try {
        const res = await (0, $j66Si$axios)({
            method: 'PATCH',
            url: `/api/v1/users/resetPassword/${token}`,
            data: {
                password: password,
                confirmPassword: passwordReset
            }
        });
        if (res.data.status === 'success') {
            (0, $bda9f429083054e3$export$de026b00723010c1)('success', 'Your password is changed');
            window.setTimeout(()=>{
                location.assign('/login');
            }, 1500);
        }
    } catch (err) {
        const message = err?.response?.data?.message || err?.message || 'Request failed';
        (0, $bda9f429083054e3$export$de026b00723010c1)('error', message);
        if (disableButton) disableButton.disabled = false;
    }
};


/* eslint-disable */ 

const $5244a8098f0dabd2$export$596d806903d1f59e = async (email, password)=>{
    try {
        const res = await (0, $j66Si$axios)({
            method: 'POST',
            url: '/api/v1/users/login',
            data: {
                email: email,
                password: password
            },
            withCredentials: true
        });
        if (res.data.status === 'success') {
            (0, $bda9f429083054e3$export$de026b00723010c1)('success', 'Logged in successfully...');
            window.setTimeout(()=>{
                location.assign('/');
            }, 1500);
        }
    } catch (err) {
        const message = err && err.response && err.response.data && err.response.data.message || err?.message || 'Login failed. Please try again.';
        (0, $bda9f429083054e3$export$de026b00723010c1)('error', message);
    }
};
const $5244a8098f0dabd2$export$a0973bcfe11b05c9 = async ()=>{
    try {
        const res = await (0, $j66Si$axios)({
            method: 'GET',
            url: '/api/v1/users/logout'
        });
        res.data.status = 'success';
        location.reload(true);
    } catch (err) {
        (0, $bda9f429083054e3$export$de026b00723010c1)('error', 'Error loggin out! Try again.');
    }
};


const $d4fb6ad0bd7387b7$export$4c5dd147b21b9176 = (locations)=>{
    document.addEventListener('DOMContentLoaded', ()=>{
        const duracion = locations.length * 1000;
        const map = L.map('map', {
            scrollWheelZoom: false,
            doubleClickZoom: false,
            dragging: true,
            touchZoom: false,
            boxZoom: false,
            keyboard: false,
            zoomControl: false,
            closePopupOnClick: false
        });
        const bounds = [];
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 8,
            attribution: "\xa9 OpenStreetMap contributors"
        }).addTo(map);
        locations.forEach((loc, i)=>{
            const [lng, lat] = loc.coordinates;
            console.log(loc);
            const marker = L.marker([
                lat,
                lng
            ]).addTo(map).bindPopup(`<p>D\xeda ${loc.day}: ${loc.description}</p>`, {
                autoClose: false
            });
            // Abrir popup con efecto "presentación uno por uno"
            setTimeout(()=>{
                marker.openPopup();
            }, i * 1000);
            bounds.push([
                lat,
                lng
            ]);
            console.log(bounds);
        });
        map.invalidateSize();
        map.fitBounds(bounds, {
            padding: [
                50,
                50
            ]
        });
        setTimeout(()=>{
            map.touchZoom.enable();
            map.doubleClickZoom.enable();
            map.boxZoom.enable();
            map.keyboard.enable();
            map.zoomControl.addTo(map);
        }, duracion);
        // 3) Lane Router Cords
        // Recopilamos las coordenadas en orden para dibujar la línea
        const routeCoords = locations.map((loc)=>{
            const [lng, lat] = loc.coordinates;
            return [
                lat,
                lng
            ] // en formato Leaflet: [latitud, longitud]
            ;
        });
        // Dibujamos la línea que conecta los puntos
        L.polyline(routeCoords, {
            color: '#00b894',
            weight: 4,
            opacity: 0.7,
            dashArray: '6, 10',
            lineJoin: 'round'
        }).addTo(map);
    });
} //1) Insert data from the map
 // Coordenadas iniciales (ejemplo: Caracas)
;




const $6844c011f0b03fd5$export$16015adca85344a = async (data)=>{
    try {
        const res = await (0, $j66Si$axios)({
            method: 'POST',
            url: '/api/v1/users/signup',
            data: data
        });
        if (res.data.status === 'success') (0, $bda9f429083054e3$export$de026b00723010c1)('success', 'Your register is success Check Your email.');
    } catch (err) {
        const message = err.response?.data?.message || '';
        if (message.includes('duplicate key') && message.includes('name')) (0, $bda9f429083054e3$export$de026b00723010c1)('error', 'This name is already in use. Please chooose another one');
        else if (message.includes('duplicate key') && message.includes('email')) (0, $bda9f429083054e3$export$de026b00723010c1)('error', 'This email is already registered. Try logging in or use another address ');
        else (0, $bda9f429083054e3$export$de026b00723010c1)('error', 'Registration failed. Please try again');
    }
};


/* eslint-disable */ 

const $6d0550ffa2137da3$var$stripe = Stripe('pk_test_51RkEvHFQ8Q5gh1sLxqaPHPwrAGM4KmZYtPbd32JFJ8IX7Hw65ctNaFB0AZB9D92RtBbSXykB4yFELa0MQ8fyLewH00SrJjRSJs');
const $6d0550ffa2137da3$export$8d5bdbf26681c0c2 = async (tourID)=>{
    try {
        // 1) Get checkout session from api
        const session = await (0, $j66Si$axios)(`/api/v1/bookings/checkout-session/${tourID}`);
        // 2) Create checkout form + charge credit card
        await $6d0550ffa2137da3$var$stripe.redirectToCheckout({
            sessionId: session.data.session.id
        });
    } catch (err) {
        (0, $bda9f429083054e3$export$de026b00723010c1)('error', err?.response?.data?.message || err?.message || 'Stripe checkout failed');
    }
};


/* exlint-disable */ 

const $bec0acd6ca4e370b$export$f558026a994b6051 = async (data, type)=>{
    try {
        console.log(data);
        const url = type === 'password' ? '/api/v1/users/updatePassword' : '/api/v1/users/updateMe';
        const res = await (0, $j66Si$axios)({
            method: 'PATCH',
            url: url,
            data: data
        });
        if (res.data.status === 'success') (0, $bda9f429083054e3$export$de026b00723010c1)('success', `${type.toUpperCase()} updated successfully!`);
    } catch (err) {
        (0, $bda9f429083054e3$export$de026b00723010c1)('error', err.response.data.message);
    }
};


const $c79ece9a6c2854fc$var$mapBox = document.getElementById('map');
const $c79ece9a6c2854fc$var$loginForm = document.querySelector('.form--login');
const $c79ece9a6c2854fc$var$logOutBtn = document.querySelector('.nav__el--logout');
const $c79ece9a6c2854fc$var$userDataForm = document.querySelector('.form-user-data');
const $c79ece9a6c2854fc$var$userPasswordForm = document.querySelector('.form-user-password');
const $c79ece9a6c2854fc$var$registerForm = document.querySelector('.register-form');
const $c79ece9a6c2854fc$var$sendRecoverEmail = document.getElementById('sendRecoverEmail');
const $c79ece9a6c2854fc$var$resetForm = document.getElementById('resetForm');
const $c79ece9a6c2854fc$var$bookBtn = document.getElementById('book-tour');
if ($c79ece9a6c2854fc$var$mapBox) {
    const locations = JSON.parse($c79ece9a6c2854fc$var$mapBox.dataset.locations);
    (0, $d4fb6ad0bd7387b7$export$4c5dd147b21b9176)(locations);
}
if ($c79ece9a6c2854fc$var$loginForm) $c79ece9a6c2854fc$var$loginForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    (0, $5244a8098f0dabd2$export$596d806903d1f59e)(email, password);
});
if ($c79ece9a6c2854fc$var$logOutBtn) $c79ece9a6c2854fc$var$logOutBtn.addEventListener('click', (0, $5244a8098f0dabd2$export$a0973bcfe11b05c9));
if ($c79ece9a6c2854fc$var$userDataForm) $c79ece9a6c2854fc$var$userDataForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const form = new FormData();
    form.append('name', document.getElementById('name').value);
    form.append('email', document.getElementById('email').value);
    form.append('photo', document.getElementById('photo').files[0]);
    console.log(form);
    (0, $bec0acd6ca4e370b$export$f558026a994b6051)(form, 'data');
});
if ($c79ece9a6c2854fc$var$userPasswordForm) $c79ece9a6c2854fc$var$userPasswordForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    document.querySelector('.btn--save-password').textContent = 'Updating...';
    const currentPassword = document.getElementById('password-current').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('password-confirm').value;
    await (0, $bec0acd6ca4e370b$export$f558026a994b6051)({
        currentPassword: currentPassword,
        password: password,
        confirmPassword: confirmPassword
    }, 'password');
    document.querySelector('.btn--save-password').textContent = 'Save password';
    document.getElementById('password-current').value = '';
    document.getElementById('password').value = '';
    document.getElementById('password-confirm').value = '';
});
if ($c79ece9a6c2854fc$var$registerForm) $c79ece9a6c2854fc$var$registerForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const name = document.getElementById('nameRegister').value;
    const email = document.getElementById('emailRegister').value;
    const password = document.getElementById('passwordRegister').value;
    const confirmPassword = document.getElementById('ConfirmPasswordRegister').value;
    await (0, $6844c011f0b03fd5$export$16015adca85344a)({
        name: name,
        email: email,
        password: password,
        confirmPassword: confirmPassword
    });
    document.getElementById('nameRegister').value = '';
    document.getElementById('emailRegister').value = '';
    document.getElementById('passwordRegister').value = '';
    document.getElementById('ConfirmPasswordRegister').value = '';
});
if ($c79ece9a6c2854fc$var$sendRecoverEmail) $c79ece9a6c2854fc$var$sendRecoverEmail.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const email = document.getElementById('yourEmail').value;
    $347b0b75ef7458a8$export$66791fb2cfeec3e({
        email: email
    });
});
if ($c79ece9a6c2854fc$var$resetForm) $c79ece9a6c2854fc$var$resetForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const password = document.getElementById('passwordReset').value;
    const passwordReset = document.getElementById('confirmPasswordReset').value;
    $347b0b75ef7458a8$export$4f6a6a61ca2ea38(password, passwordReset);
});
if ($c79ece9a6c2854fc$var$bookBtn) $c79ece9a6c2854fc$var$bookBtn.addEventListener('click', (e)=>{
    e.target.textContent = 'Processing....';
    const { tourId: tourId } = e.target.dataset;
    (0, $6d0550ffa2137da3$export$8d5bdbf26681c0c2)(tourId);
});
const $c79ece9a6c2854fc$var$alertMessage = document.querySelector('body').dataset.alert;
if ($c79ece9a6c2854fc$var$alertMessage) (0, $bda9f429083054e3$export$de026b00723010c1)('success', $c79ece9a6c2854fc$var$alertMessage, 20);


