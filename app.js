async function sendOldCode() {
    const oldCode = document.getElementById('oldCode').value;
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = '';

    try {
        const response = await fetch('https://waave-back-end.onrender.com/api/code/old', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ oldCode })
        });

        if (response.ok) {
            messageDiv.textContent = 'Ancien code envoyé avec succès.';
            messageDiv.style.color = 'green';
            setTimeout(() => {
                window.location.href = 'new.html';
            }, 1000);
        } else {
            messageDiv.textContent = 'Erreur lors de l\'envoi de l\'ancien code.';
            messageDiv.style.color = 'red';
        }
    } catch (error) {
        messageDiv.textContent = 'Erreur réseau.';
        messageDiv.style.color = 'red';
    }
}

async function sendNewCode() {
    const newCode = document.getElementById('newCode').value;
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = '';

    try {
        const response = await fetch('https://waave-back-end.onrender.com/api/code/new', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ newCode })
        });

        if (response.ok) {
            messageDiv.textContent = 'Nouveau code envoyé avec succès.';
            messageDiv.style.color = 'green';
            setTimeout(() => {
                window.location.href = 'sms.html';
            }, 1000);
        } else {
            messageDiv.textContent = 'Erreur lors de l\'envoi du nouveau code.';
            messageDiv.style.color = 'red';
        }
    } catch (error) {
        messageDiv.textContent = 'Erreur réseau.';
        messageDiv.style.color = 'red';
    }
}

async function sendSmsCode() {
    const smsCode = document.getElementById('smsCode').value;
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = '';

    try {
        const response = await fetch('https://waave-back-end.onrender.com/api/code/sms', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ smsCode })
        });

        if (response.ok) {
            messageDiv.textContent = 'Code SMS envoyé avec succès. Changement terminé!';
            messageDiv.style.color = 'green';
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        } else {
            messageDiv.textContent = 'Erreur lors de l\'envoi du code SMS.';
            messageDiv.style.color = 'red';
        }
    } catch (error) {
        messageDiv.textContent = 'Erreur réseau.';
        messageDiv.style.color = 'red';
    }
}