(function(){
  const form=document.getElementById('cbp-order-form');
  if(!form)return;
  const install=document.getElementById('installation');
  const total=document.getElementById('order-total');
  const business=document.getElementById('business');
  const update=()=>{total.textContent=install.checked?'$124':'$99';};
  install.addEventListener('change',update);update();
  form.addEventListener('submit',function(e){
    e.preventDefault();
    if(!form.reportValidity())return;
    const cfg=window.CBP_CONFIG||{};
    const url=install.checked?cfg.stripeInstallLink:cfg.stripeBaseLink;
    if(!url||url.startsWith('REPLACE_')){
      alert('The order page is built, but CBP still needs to add its Stripe payment link before accepting orders. Your selected business is '+business.value+'.');
      return;
    }
    const ref='CBP-'+business.value.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'-'+Date.now();
    const target=new URL(url);
    target.searchParams.set('client_reference_id',ref);
    window.location.href=target.toString();
  });
})();
