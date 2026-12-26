document.getElementById('apply-form').addEventListener('submit', async (e) => {
  e.preventDefault();

  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: 'service_blh420f',
      template_id: 'template_c54tclh',
      user_id: 'lnJ_0xZNTZeo5I_Jt',
      template_params: Object.fromEntries(new FormData(e.target))
    })
  });

  if (res.ok) {
    window.location.href = '/apply-thanks';
  } else {
    alert('Something went wrong. Please try again.');
  }
});
