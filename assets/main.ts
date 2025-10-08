{
const RegEx=/^[a-zA-Z0-9]+@[a-zA-Z]+\.com$/;

 const First=document.getElementById("First") as HTMLFormElement | null;
 const Last=document.getElementById("Last") as HTMLFormElement | null;
 const Email=document.getElementById("Email") as HTMLFormElement | null;
 const Query=document.getElementById("Query") as HTMLFormElement | null;
 const div1=document.getElementById("div1") as HTMLFormElement | null;
 const div2=document.getElementById("div2") as HTMLFormElement | null;
 const General=document.getElementById("General") as HTMLFormElement | null;
 const Support=document.getElementById("Support") as HTMLFormElement | null;
 const Message=document.getElementById("Message") as HTMLFormElement | null;
 const check=document.getElementById("check") as HTMLFormElement | null;
const success=document.getElementById("success")as HTMLElement ;
let errorSupport:boolean=true;
let errorGeneral:boolean=true;
let Errors:boolean[] = [];

const feedback = document.querySelectorAll(".invalid-feedback");

 let errorcheck:boolean=true;

check?.addEventListener('click', function () {
  if (check.checked) {
    check.classList.add("check");
    errorcheck = false;
    feedback[5].classList.remove("d-block"); // إخفاء الرسالة
  } else {
    errorcheck = true;
    check.classList.remove("check");
    feedback[5].classList.add("d-block"); // إظهار الرسالة
  }
});

General?.addEventListener('click', function() {
  if (General.checked) {
    General.classList.add("radio");
    div1?.classList.add("Query");
    Support?.classList.remove("radio");
    div2?.classList.remove("Query");
    errorGeneral=false;
  } else {
      errorGeneral=true;
      div1?.classList.remove("Query");
      General.classList.remove("radio");
  }
});

Support?.addEventListener('click', function() {
  if (Support.checked) {
    Support.classList.add("radio");
    div2?.classList.add("Query");
    
    General?.classList.remove("radio");
    div1?.classList.remove("Query");
    errorSupport=false;
  } else {
      errorSupport=true;
    Support.classList.remove("radio");
    div2?.classList.remove("Query");
  }
});

 const btn=document.getElementById("btn");
 btn?.addEventListener('click',function(){
    
    if (!First?.value) {
        First?.classList.add("is-invalid")
        Errors.push(false);
    }
    if (!Last?.value) {
        Last?.classList.add("is-invalid")
        Errors.push(false);
    }
    if (!Email?.value) {
        Email?.classList.add("is-invalid")
        Errors.push(false);
     }
    if(!RegEx.test(Email?.value as string)){
        const errorEmailElem = document.getElementById("errorEmail");
        if (errorEmailElem) {
          errorEmailElem.innerHTML = "Please enter a valid email address";
          Email?.classList.add("is-invalid")
        Errors.push(false);
      }
    }
    if (errorGeneral && errorSupport) {
        Query?.classList.add("is-invalid");
        Errors.push(false);
    }
    if (!Message?.value) {
        Message?.classList.add("is-invalid")
        Errors.push(false);
    }
    if (errorcheck) {
        check?.classList.add("is-invalid")
        Errors.push(false);
    }

    if (Errors.length===0) {
        First!.value = "";
        Last!.value = "";
        Email!.value = "";
        if (Support) {
            Support.checked=null;
            Support.classList.remove("radio");
        }
        div2?.classList.remove("Query");
        if (General) {
            General.checked = null;
            General.classList.remove("radio");
        }
        div1?.classList.remove("Query");
        Message!.value = "";
        if (check) {
          check.checked=null;
          check.classList.remove("check");
        }
        success.classList.remove("hidden");
    }

  });



}