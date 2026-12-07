/* Front-end scaffold. Connect a secured backend before enabling AI/live agent. */
(()=> {
 const launcher=document.createElement('button');
 launcher.id='beer-chat-launcher';launcher.type='button';launcher.setAttribute('aria-expanded','false');
 launcher.innerHTML='✦ <span>Chat với Hikari</span>';
 const panel=document.createElement('section');panel.id='beer-chat-panel';panel.setAttribute('aria-label','Trò chuyện với Hikari');
 panel.innerHTML='<header class="bc-head"><div class="bc-avatar">H</div><div><strong>HIKARI HAIR STUDIO</strong><div class="bc-status">Tư vấn viên trực tuyến · AI + nhân viên</div></div><button class="bc-close" type="button" aria-label="Đóng">×</button></header><div class="bc-messages" aria-live="polite"><div class="bc-msg bot">Hikari xin chào! ✨\nMình có thể giúp bạn tìm hiểu dịch vụ, tham khảo giá và đặt lịch. Bạn đang quan tâm đến dịch vụ nào?</div></div><div class="bc-quick"><button type="button">Bảng giá</button><button type="button">Tư vấn màu tóc</button><button type="button">Đặt lịch</button><button type="button">Gặp nhân viên</button></div><form class="bc-compose"><input aria-label="Tin nhắn" placeholder="Nhập tin nhắn..." autocomplete="off"><button type="submit" aria-label="Gửi">➤</button></form><div class="bc-foot">Kênh chat đang ở chế độ chờ kết nối máy chủ bảo mật.</div>';
 document.body.append(launcher,panel);
 const messages=panel.querySelector('.bc-messages'),form=panel.querySelector('form'),input=panel.querySelector('input');
 const add=(text,who='bot')=>{const el=document.createElement('div');el.className='bc-msg '+who;el.textContent=text;messages.append(el);messages.scrollTop=messages.scrollHeight};
 const open=()=>{panel.classList.add('is-open');launcher.setAttribute('aria-expanded','true');input.focus()};
 const close=()=>{panel.classList.remove('is-open');launcher.setAttribute('aria-expanded','false')};
 launcher.addEventListener('click',()=>panel.classList.contains('is-open')?close():open());
 panel.querySelector('.bc-close').addEventListener('click',close);
 async function send(text){
  const value=(text||'').trim();if(!value)return;add(value,'user');input.value='';
  // Backend endpoint is intentionally not enabled until its secret-backed service is configured.
  add('Cảm ơn bạn đã nhắn Hikari! Hệ thống tư vấn tự động đang được hoàn thiện. Bạn có thể liên hệ nhân viên ngay qua Zalo để được hỗ trợ: 0356788663.','bot');
 }
 form.addEventListener('submit',e=>{e.preventDefault();send(input.value)});
 panel.querySelectorAll('.bc-quick button').forEach(b=>b.addEventListener('click',()=>send(b.textContent)));
})();