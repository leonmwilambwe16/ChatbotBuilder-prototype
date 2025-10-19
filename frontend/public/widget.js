(function () {
  const botId = window.botId;
  const iframe = document.createElement('iframe');
  iframe.src = `http://localhost:5173/embed/bot/${botId}`;
  iframe.style.position = 'fixed';
  iframe.style.bottom = '20px';
  iframe.style.right = '20px';
  iframe.style.width = '350px';
  iframe.style.height = '500px';
  iframe.style.border = 'none';
  iframe.style.zIndex = '9999';
  iframe.style.borderRadius = '10px';
  iframe.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
  document.body.appendChild(iframe);
})();
