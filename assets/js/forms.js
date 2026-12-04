(function(){
  document.querySelectorAll("form[data-formsubmit]").forEach(form=>{
    form.addEventListener("submit", event=>{
      if(!form.checkValidity()){
        event.preventDefault();
        form.reportValidity();
        return;
      }
      const button=form.querySelector('button[type="submit"]');
      if(button){
        button.disabled=true;
        button.textContent="Sending...";
      }
    });
  });
})();
