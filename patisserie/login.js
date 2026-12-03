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
        if(sessiondata.isSuccess) {
            $(location).attr('href','dboard.html');
        } else {
            loadFirst(); 
        }

    });
};

var handleFormsEvents = function(){
    $.validate({
        form : '#frmLogin',
        modules: 'security'
    });
};

var onLogin = function() {
    $("#frmLogin").submit(function(e) {
        e.preventDefault();
        $('#login').block(formatBlock());
        var loginObj = $("#frmLogin").serializeArray();

        $.post('loginStudent.php', loginObj, function(data) {
            if (!data.isSuccess) {
                var msg = data.msg;
                $('#errorMessage').text(msg);
                $('#loginError').fadeIn();

                setTimeout(function() {
                    $('#loginError').fadeOut();
                }, 5000);
            } else {
                checkSession();
            }

            $("#login").unblock();
        }, 'json');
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