(function(){
  async function submitWithRedirect(form, button, buttonLabel){
    const status=form.querySelector(".form-status");
    const next=form.querySelector('input[name="_next"]');
    try{
      if(!next || !next.value){
        throw new Error("The thank-you page URL is missing.");
      }
      const endpoint=form.action.replace("https://formsubmit.co/","https://formsubmit.co/ajax/");
      const response=await fetch(endpoint,{
        method:"POST",
        headers:{Accept:"application/json"},
        body:new FormData(form)
      });
      const result=await response.json();
      if(!response.ok || (result.success!==true && result.success!=="true")){
        throw new Error(result.message || "The form submission was not accepted.");
      }
      window.location.assign(next.value);
    }catch(error){
      console.error("Form submission failed:",error);
      if(status){
        status.classList.add("error");
        status.textContent="We couldn't submit your form. Please try again.";
      }
      if(button){
        button.disabled=false;
        button.textContent=buttonLabel;
      }
    }
  }

  document.querySelectorAll("form[data-formsubmit]").forEach(form=>{
    form.addEventListener("submit", event=>{
      if(!form.checkValidity()){
        event.preventDefault();
        form.reportValidity();
        return;
      }
      const button=form.querySelector('button[type="submit"]');
      if(form.hasAttribute("data-ajax-redirect")){
        event.preventDefault();
        const status=form.querySelector(".form-status");
        if(status){
          status.classList.remove("error");
          status.textContent="Sending your submission...";
        }
        const buttonLabel=button ? button.textContent : "";
        if(button){
          button.disabled=true;
          button.textContent="Sending...";
        }
        submitWithRedirect(form,button,buttonLabel);
        return;
      }
      if(button){
        button.disabled=true;
        button.textContent="Sending...";
      }
    });
  });
})();
