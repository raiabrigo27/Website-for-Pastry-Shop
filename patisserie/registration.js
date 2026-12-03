document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registration');

    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();

            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const gender = document.querySelector('input[name="gender"]:checked').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const contactNum = document.getElementById('contactNum').value;
            const username = document.getElementById('username').value;

            const formData = new FormData();
            formData.append('firstName', firstName);
            formData.append('lastName', lastName);
            formData.append('gender', gender);
            formData.append('email', email);
            formData.append('password', password);
            formData.append('contactNum', contactNum);
            formData.append('username', username); 

            const xhr = new XMLHttpRequest();
            xhr.open('POST', 'registration.php', true);

            xhr.onload = function() {
                console.log(xhr.status);
                console.log(xhr.responseText);

                if (xhr.status === 200) {
                    alert('Registration successful! Please proceed to Login.');
                    form.reset();
                } else {
                    alert('Error. Please try again');
                }
            };

            xhr.send(formData);
        });
    }
});
