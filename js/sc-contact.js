(()=>{const form=document.querySelector('form[name="njcc-contact"]');const feedback=document.getElementById('sc-form-feedback');if(!form||!feedback)return;
const show=(msg,type)=>{feedback.textContent=msg;feedback.className='sc-form-feedback show '+type;};
form.addEventListener('submit',async ev=>{ev.preventDefault();feedback.className='sc-form-feedback';
if(!form.checkValidity()){form.reportValidity();show('Please check each required field. Use a valid email and write at least 10 characters in your message.','error');return;}
if(form.elements['bot-field']?.value){show('Unable to process this submission.','error');return;}
const button=form.querySelector('button[type="submit"]'),text=button.querySelector('span'),old=text.textContent;button.disabled=true;text.textContent='Sending…';
try{const payload=new URLSearchParams(new FormData(form));const response=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:payload.toString()});
if(!response.ok)throw new Error('Submission failed');show('Thank you for contacting NJCC. Your message has been submitted. Our team will respond as soon as possible.','success');form.reset();}
catch(err){show('Your message could not be sent right now. Please try again or contact us by email or WhatsApp.','error');}
finally{button.disabled=false;text.textContent=old;}});})();