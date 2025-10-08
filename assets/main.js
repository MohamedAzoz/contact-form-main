{
    var RegEx_1 = /^[a-zA-Z0-9]+@[a-zA-Z]+\.com$/;
    var First_1 = document.getElementById("First");
    var Last_1 = document.getElementById("Last");
    var Email_1 = document.getElementById("Email");
    var Query_1 = document.getElementById("Query");
    var div1_1 = document.getElementById("div1");
    var div2_1 = document.getElementById("div2");
    var General_1 = document.getElementById("General");
    var Support_1 = document.getElementById("Support");
    var Message_1 = document.getElementById("Message");
    var check_1 = document.getElementById("check");
    var success_1 = document.getElementById("success");
    var errorSupport_1 = true;
    var errorGeneral_1 = true;
    var Errors_1 = [];
    var feedback_1 = document.querySelectorAll(".invalid-feedback");
    var errorcheck_1 = true;
    check_1 === null || check_1 === void 0 ? void 0 : check_1.addEventListener('click', function () {
        if (check_1.checked) {
            check_1.classList.add("check");
            errorcheck_1 = false;
            feedback_1[5].classList.remove("d-block"); // إخفاء الرسالة
        }
        else {
            errorcheck_1 = true;
            check_1.classList.remove("check");
            feedback_1[5].classList.add("d-block"); // إظهار الرسالة
        }
    });
    General_1 === null || General_1 === void 0 ? void 0 : General_1.addEventListener('click', function () {
        if (General_1.checked) {
            General_1.classList.add("radio");
            div1_1 === null || div1_1 === void 0 ? void 0 : div1_1.classList.add("Query");
            Support_1 === null || Support_1 === void 0 ? void 0 : Support_1.classList.remove("radio");
            div2_1 === null || div2_1 === void 0 ? void 0 : div2_1.classList.remove("Query");
            errorGeneral_1 = false;
        }
        else {
            errorGeneral_1 = true;
            div1_1 === null || div1_1 === void 0 ? void 0 : div1_1.classList.remove("Query");
            General_1.classList.remove("radio");
        }
    });
    Support_1 === null || Support_1 === void 0 ? void 0 : Support_1.addEventListener('click', function () {
        if (Support_1.checked) {
            Support_1.classList.add("radio");
            div2_1 === null || div2_1 === void 0 ? void 0 : div2_1.classList.add("Query");
            General_1 === null || General_1 === void 0 ? void 0 : General_1.classList.remove("radio");
            div1_1 === null || div1_1 === void 0 ? void 0 : div1_1.classList.remove("Query");
            errorSupport_1 = false;
        }
        else {
            errorSupport_1 = true;
            Support_1.classList.remove("radio");
            div2_1 === null || div2_1 === void 0 ? void 0 : div2_1.classList.remove("Query");
        }
    });
    var btn = document.getElementById("btn");
    btn === null || btn === void 0 ? void 0 : btn.addEventListener('click', function () {
        if (!(First_1 === null || First_1 === void 0 ? void 0 : First_1.value)) {
            First_1 === null || First_1 === void 0 ? void 0 : First_1.classList.add("is-invalid");
            Errors_1.push(false);
        }
        if (!(Last_1 === null || Last_1 === void 0 ? void 0 : Last_1.value)) {
            Last_1 === null || Last_1 === void 0 ? void 0 : Last_1.classList.add("is-invalid");
            Errors_1.push(false);
        }
        if (!(Email_1 === null || Email_1 === void 0 ? void 0 : Email_1.value)) {
            Email_1 === null || Email_1 === void 0 ? void 0 : Email_1.classList.add("is-invalid");
            Errors_1.push(false);
        }
        if (!RegEx_1.test(Email_1 === null || Email_1 === void 0 ? void 0 : Email_1.value)) {
            var errorEmailElem = document.getElementById("errorEmail");
            if (errorEmailElem) {
                errorEmailElem.innerHTML = "Please enter a valid email address";
                Email_1 === null || Email_1 === void 0 ? void 0 : Email_1.classList.add("is-invalid");
                Errors_1.push(false);
            }
        }
        if (errorGeneral_1 && errorSupport_1) {
            Query_1 === null || Query_1 === void 0 ? void 0 : Query_1.classList.add("is-invalid");
            Errors_1.push(false);
        }
        if (!(Message_1 === null || Message_1 === void 0 ? void 0 : Message_1.value)) {
            Message_1 === null || Message_1 === void 0 ? void 0 : Message_1.classList.add("is-invalid");
            Errors_1.push(false);
        }
        if (errorcheck_1) {
            check_1 === null || check_1 === void 0 ? void 0 : check_1.classList.add("is-invalid");
            Errors_1.push(false);
        }
        if (Errors_1.length === 0) {
            First_1.value = "";
            Last_1.value = "";
            Email_1.value = "";
            if (Support_1) {
                Support_1.checked = null;
                Support_1.classList.remove("radio");
            }
            div2_1 === null || div2_1 === void 0 ? void 0 : div2_1.classList.remove("Query");
            if (General_1) {
                General_1.checked = null;
                General_1.classList.remove("radio");
            }
            div1_1 === null || div1_1 === void 0 ? void 0 : div1_1.classList.remove("Query");
            Message_1.value = "";
            if (check_1) {
                check_1.checked = null;
                check_1.classList.remove("check");
            }
            success_1.classList.remove("hidden");
        }
    });
}
