document.addEventListener('DOMContentLoaded', () => {
  // Theme Selector
  const themeSelect = document.getElementById('themeSelect');
  const htmlElement = document.documentElement;

  // Elements - Personnel & Date
  const personnelNameInput = document.getElementById('personnelName');
  const reportDateInput = document.getElementById('reportDate');
  
  // Section 1 - Teknik Destek
  const tdCustomer = document.getElementById('tdCustomer');
  const tdSupport = document.getElementById('tdSupport');
  const tdResult = document.getElementById('tdResult');
  const addTdBtn = document.getElementById('addTdBtn');
  const tdListContainer = document.getElementById('tdList');
  
  // Section 2 - Tamamlanan İşler
  const compAction = document.getElementById('compAction');
  const compCustomer = document.getElementById('compCustomer');
  const addCompBtn = document.getElementById('addCompBtn');
  const compListContainer = document.getElementById('compList');

  // Section 3 - Bekleyen İşler
  const pendAction = document.getElementById('pendAction');
  const pendStatus = document.getElementById('pendStatus');
  const pendReason = document.getElementById('pendReason');
  const addPendBtn = document.getElementById('addPendBtn');
  const pendListContainer = document.getElementById('pendList');

  // Section 4 & 5 - Genel Değerlendirme & Ek Not
  const generalEvalInput = document.getElementById('generalEval');
  const extraNoteInput = document.getElementById('extraNote');

  // Preview & Actions
  const reportOutput = document.getElementById('reportOutput');
  const copyBtn = document.getElementById('copyBtn');
  const mobileCopyBtn = document.getElementById('mobileCopyBtn');
  const copyText = document.getElementById('copyText');
  const copyIcon = document.getElementById('copyIcon');
  const resetBtn = document.getElementById('resetBtn');
  const toast = document.getElementById('toast');

  // State
  let tdItems = [];
  let compItems = [];
  let pendItems = [];

  // ==========================================
  // TEMA YÖNETİMİ
  // ==========================================
  function initTheme() {
    const savedTheme = localStorage.getItem('report_theme') || 'black-red';
    applyTheme(savedTheme);
    if (themeSelect) {
      themeSelect.value = savedTheme;
      themeSelect.addEventListener('change', (e) => {
        applyTheme(e.target.value);
      });
    }
  }

  function applyTheme(themeName) {
    htmlElement.setAttribute('data-theme', themeName);
    localStorage.setItem('report_theme', themeName);
  }

  // ==========================================
  // TARİH BAŞLATMA
  // ==========================================
  function initDate() {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    reportDateInput.value = `${dd}.${mm}.${yyyy}`;
  }

  // ==========================================
  // LOCALSTORAGE YÜKLEME VE KAYDETME
  // ==========================================
  function loadSavedData() {
    const savedName = localStorage.getItem('report_personnel_name');
    if (savedName) personnelNameInput.value = savedName;

    try {
      const savedTd = localStorage.getItem('report_td_items');
      if (savedTd) tdItems = JSON.parse(savedTd);

      const savedComp = localStorage.getItem('report_comp_items');
      if (savedComp) compItems = JSON.parse(savedComp);

      const savedPend = localStorage.getItem('report_pend_items');
      if (savedPend) pendItems = JSON.parse(savedPend);

      const savedEval = localStorage.getItem('report_general_eval');
      if (savedEval) generalEvalInput.value = savedEval;

      const savedNote = localStorage.getItem('report_extra_note');
      if (savedNote) extraNoteInput.value = savedNote;
    } catch (e) {
      console.error('Veri yüklenirken hata:', e);
    }

    renderLists();
    updateReport();
  }

  function persistData() {
    localStorage.setItem('report_personnel_name', personnelNameInput.value);
    localStorage.setItem('report_td_items', JSON.stringify(tdItems));
    localStorage.setItem('report_comp_items', JSON.stringify(compItems));
    localStorage.setItem('report_pend_items', JSON.stringify(pendItems));
    localStorage.setItem('report_general_eval', generalEvalInput.value);
    localStorage.setItem('report_extra_note', extraNoteInput.value);
  }

  // ==========================================
  // LİSTELERİ EKRANA ÇİZME (RENDER)
  // ==========================================
  function renderLists() {
    // 1. Teknik Destek Listesi
    tdListContainer.innerHTML = '';
    tdItems.forEach((item, index) => {
      const div = document.createElement('div');
      div.className = 'entry-item';
      div.innerHTML = `
        <div class="entry-text">
          <strong>#${index + 1} Müşteri:</strong> ${escapeHtml(item.customer || '-')}<br>
          <small>Destek: ${escapeHtml(item.support || '-')} | Sonuç: ${escapeHtml(item.result || '-')}</small>
        </div>
        <button class="del-btn" title="Bu kaydı sil" data-index="${index}">✕</button>
      `;
      div.querySelector('.del-btn').addEventListener('click', () => {
        tdItems.splice(index, 1);
        persistData();
        renderLists();
        updateReport();
      });
      tdListContainer.appendChild(div);
    });

    // 2. Tamamlanan İşler Listesi
    compListContainer.innerHTML = '';
    compItems.forEach((item, index) => {
      const div = document.createElement('div');
      div.className = 'entry-item';
      div.innerHTML = `
        <div class="entry-text">
          <strong>#${index + 1} İşlem:</strong> ${escapeHtml(item.action || '-')}<br>
          <small>Firma / Birim: ${escapeHtml(item.customer || '-')}</small>
        </div>
        <button class="del-btn" title="Bu kaydı sil" data-index="${index}">✕</button>
      `;
      div.querySelector('.del-btn').addEventListener('click', () => {
        compItems.splice(index, 1);
        persistData();
        renderLists();
        updateReport();
      });
      compListContainer.appendChild(div);
    });

    // 3. Bekleyen İşler Listesi
    pendListContainer.innerHTML = '';
    pendItems.forEach((item, index) => {
      const div = document.createElement('div');
      div.className = 'entry-item';
      div.innerHTML = `
        <div class="entry-text">
          <strong>#${index + 1} İşlem:</strong> ${escapeHtml(item.action || '-')}<br>
          <small>Durum: ${escapeHtml(item.status || '-')} | Neden: ${escapeHtml(item.reason || '-')}</small>
        </div>
        <button class="del-btn" title="Bu kaydı sil" data-index="${index}">✕</button>
      `;
      div.querySelector('.del-btn').addEventListener('click', () => {
        pendItems.splice(index, 1);
        persistData();
        renderLists();
        updateReport();
      });
      pendListContainer.appendChild(div);
    });
  }

  // ==========================================
  // METİN OLUŞTURUCU (GÖRSELE %100 SADIK ŞABLON)
  // ==========================================
  function updateReport() {
    const name = personnelNameInput.value.trim();
    const date = reportDateInput.value.trim();

    let text = `GÜNLÜK İŞ RAPORU\n`;
    text += `Personel Adı Soyadı: ${name}\n`;
    text += `Rapor Tarihi: ${date}\n\n`;

    // 1. Teknik Destek Verilenler
    text += `1. Teknik Destek Verilenler\n`;
    if (tdItems.length === 0) {
      text += `Yok\n\n`;
    } else {
      tdItems.forEach((item, i) => {
        text += `• Müşteri / Firma: ${item.customer || 'Yok'}\n`;
        text += `• Verilen destek: ${item.support || 'Yok'}\n`;
        text += `• Sonuç: ${item.result || 'Yok'}\n`;
        if (i < tdItems.length - 1) text += `\n`;
      });
      text += `\n`;
    }

    // 2. Tamamlanan İşler
    text += `2. Tamamlanan İşler\n`;
    if (compItems.length === 0) {
      text += `Yok\n\n`;
    } else {
      compItems.forEach((item, i) => {
        text += `• Yapılan işlem: ${item.action || 'Yok'}\n`;
        text += `• İlgili müşteri / Firma: ${item.customer || 'Yok'}\n`;
        if (i < compItems.length - 1) text += `\n`;
      });
      text += `\n`;
    }

    // 3. Bekleyen / Sarkan İşler
    text += `3. Bekleyen / Sarkan İşler\n`;
    if (pendItems.length === 0) {
      text += `Yok\n\n`;
    } else {
      pendItems.forEach((item, i) => {
        text += `• Yapılacak işlem: ${item.action || 'Yok'}\n`;
        text += `• Mevcut durum: ${item.status || 'Yok'}\n`;
        text += `• Bekleme / Gecikme nedeni: ${item.reason || 'Yok'}\n`;
        if (i < pendItems.length - 1) text += `\n`;
      });
      text += `\n`;
    }

    // 4. Genel Değerlendirme
    const evalText = generalEvalInput.value.trim();
    text += `4. Genel Değerlendirme (İsteğe Bağlı)\n`;
    text += `• Gün içerisindeki genel değerlendirme, karşılaşılan sorunlar veya öneriler: ${evalText ? evalText : 'Yok'}\n\n`;

    // 5. Ek Not
    const noteText = extraNoteInput.value.trim();
    text += `5.Ek Not (İsteğe Bağlı):\n`;
    text += `${noteText ? noteText : 'Yok'}`;

    reportOutput.value = text;
  }

  // ==========================================
  // FORM ELEMANLARINI EKLEME
  // ==========================================
  function handleAddTd() {
    const customer = tdCustomer.value.trim();
    const support = tdSupport.value.trim();
    const result = tdResult.value.trim();

    if (!customer && !support && !result) {
      showToast('Lütfen en az bir alanı doldurunuz.');
      return;
    }

    tdItems.push({ customer, support, result });
    tdCustomer.value = '';
    tdSupport.value = '';
    tdResult.value = '';
    tdCustomer.focus();

    persistData();
    renderLists();
    updateReport();
  }

  function handleAddComp() {
    const action = compAction.value.trim();
    const customer = compCustomer.value.trim();

    if (!action && !customer) {
      showToast('Lütfen en az bir alanı doldurunuz.');
      return;
    }

    compItems.push({ action, customer });
    compAction.value = '';
    compCustomer.value = '';
    compAction.focus();

    persistData();
    renderLists();
    updateReport();
  }

  function handleAddPend() {
    const action = pendAction.value.trim();
    const status = pendStatus.value.trim();
    const reason = pendReason.value.trim();

    if (!action && !status && !reason) {
      showToast('Lütfen en az bir alanı doldurunuz.');
      return;
    }

    pendItems.push({ action, status, reason });
    pendAction.value = '';
    pendStatus.value = '';
    pendReason.value = '';
    pendAction.focus();

    persistData();
    renderLists();
    updateReport();
  }

  // Enter ile hızlı ekleme
  tdResult.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); handleAddTd(); }
  });
  compCustomer.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); handleAddComp(); }
  });
  pendReason.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); handleAddPend(); }
  });

  addTdBtn.addEventListener('click', handleAddTd);
  addCompBtn.addEventListener('click', handleAddComp);
  addPendBtn.addEventListener('click', handleAddPend);

  // Değişiklikleri dinleme
  personnelNameInput.addEventListener('input', () => { persistData(); updateReport(); });
  reportDateInput.addEventListener('input', updateReport);
  generalEvalInput.addEventListener('input', () => { persistData(); updateReport(); });
  extraNoteInput.addEventListener('input', () => { persistData(); updateReport(); });

  // ==========================================
  // KOPYALAMA İŞLEMİ
  // ==========================================
  async function copyReportToClipboard() {
    try {
      await navigator.clipboard.writeText(reportOutput.value);
      showToast('Rapor panoya kopyalandı! ✓');
      
      copyBtn.classList.add('copied');
      copyText.textContent = 'Kopyalandı! ✓';
      copyIcon.textContent = '✅';

      if (mobileCopyBtn) {
        mobileCopyBtn.classList.add('copied');
        mobileCopyBtn.innerHTML = '<span>✅</span> Kopyalandı! ✓';
      }

      setTimeout(() => {
        copyBtn.classList.remove('copied');
        copyText.textContent = 'Raporu Kopyala';
        copyIcon.textContent = '📋';
        if (mobileCopyBtn) {
          mobileCopyBtn.classList.remove('copied');
          mobileCopyBtn.innerHTML = '<span>📋</span> Raporu Kopyala';
        }
      }, 2500);
    } catch (err) {
      // Fallback
      reportOutput.select();
      document.execCommand('copy');
      showToast('Rapor panoya kopyalandı! ✓');
    }
  }

  copyBtn.addEventListener('click', copyReportToClipboard);
  if (mobileCopyBtn) {
    mobileCopyBtn.addEventListener('click', copyReportToClipboard);
  }

  // ==========================================
  // FORMU SIFIRLAMA
  // ==========================================
  resetBtn.addEventListener('click', () => {
    if (confirm('Bugünkü rapor listelerini temizlemek istediğinize emin misiniz? (İsminiz korunacaktır)')) {
      tdItems = [];
      compItems = [];
      pendItems = [];
      generalEvalInput.value = '';
      extraNoteInput.value = '';
      persistData();
      renderLists();
      updateReport();
      showToast('Form başarıyla sıfırlandı.');
    }
  });

  // ==========================================
  // BİLDİRİM (TOAST)
  // ==========================================
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2500);
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Başlat
  initTheme();
  initDate();
  loadSavedData();
});
