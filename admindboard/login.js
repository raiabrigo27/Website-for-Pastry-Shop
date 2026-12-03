var formatBlock = function() {
    return {
        message: 'Please Wait <img style="display:inline;width: 20px; height:20px;" src="public/img/bg.png"/>',
        css: {
            border: 'none',
            padding: '15px',
            backgroundColor: '#000',
            '-webkit-border-radius': '10px',
            '-moz-border-radius': '10px',
            opacity: .8,
            color: '#000'
        }
    };
};

var loadFirst = function() {
    setTimeout(function() {
        $('#loader').addClass('hidden');
    }, 400);
};

var checkSession = function() {
    $.get('checksession.php', function(data) {
        var sessiondata = $.parseJSON(data);
        if (sessiondata.isSuccess) {
            $(location).attr('href', 'admindashboard.html');
        } else {
            loadFirst();
        }
    });
};

var handleFormsEvents = function() {
    $.validate({
        form: '#frmLogin',
        modules: 'security'
    });
};

var onLogin = function() {
    $("#frmLogin").submit(function(e) {
        e.preventDefault();  // Prevent form submission

        $('#loginError').hide();  // Hide the error message initially
        $('#login').block(formatBlock());  // Block UI for loading indication

        var loginObj = $("#frmLogin").serializeArray();  // Serialize form data

        $.post('login.php', loginObj, function(data) {
            // Check if login was successful
            if (!data.isSuccess) {
                var msg = data.msg;  // Get error message from server
                $('#errorMessage').text(msg);  // Set the error message
                $('#loginError').fadeIn();  // Show the error message

                // Hide the error message after 5 seconds
                setTimeout(function() {
                    $('#loginError').fadeOut();
                }, 5000);
            } else {
                checkSession();  // If login successful, check session
            }

            $("#login").unblock();  // Unblock UI
        }, 'json');  // Expecting JSON response
    });
};



var Login = function (){
    "use strict";

    return {
        init: function(){
            //checkSession() 
            handleFormsEvents()
            onLogin()

            //btnForgotPass(),
            //cancel(),
            //onForgotPass()
        }
    }
}()