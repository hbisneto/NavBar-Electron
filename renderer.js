document.addEventListener('DOMContentLoaded', () => {
  const menuItems = document.querySelectorAll('.menu-item');
  const submenu = document.getElementById('submenu');

  menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const action = item.dataset.action;
      showSubmenu(action, e.target.offsetLeft);
    });

    item.addEventListener('mouseenter', (e) => {
      const action = item.dataset.action;
      showSubmenu(action, e.target.offsetLeft);
    });
  });

  submenu.addEventListener('mouseleave', () => {
    submenu.classList.add('hidden');
  });

  function showSubmenu(section, leftPos) {
    submenu.innerHTML = '';
    submenu.classList.remove('hidden');
    submenu.style.left = `${leftPos}px`;

    if (section === 'file') {
      submenu.innerHTML = `
        <div class="submenu-item" data-action="new-window">New Window (Ctrl+N)</div>
        <div class="submenu-item" data-action="open-file">Open File</div>
        <hr>
        <div class="submenu-item" data-action="quit">Quit</div>
      `;
      submenu.querySelectorAll('.submenu-item').forEach(subItem => {
        subItem.addEventListener('click', () => {
          const subAction = subItem.dataset.action;
          if (subAction === 'new-window') {
            window.electronAPI.send('create-new-window');
          } else if (subAction === 'quit') {
            window.electronAPI.send('app-quit');
          }
          submenu.classList.add('hidden');
        });
      });
    } else if (section === 'edit') {
      submenu.innerHTML = `
        <div class="submenu-item" data-action="undo">Undo (Ctrl+Z)</div>
        <div class="submenu-item" data-action="redo">Redo (Ctrl+Shift+Z)</div>
        <hr>
        <div class="submenu-item" data-action="cut">Cut (Ctrl+X)</div>
        <div class="submenu-item" data-action="copy">Copy (Ctrl+C)</div>
        <div class="submenu-item" data-action="paste">Paste (Ctrl+V)</div>
      `;
      // Adicione listeners para ações do Edit se necessário
    } else if (section === 'view') {
      submenu.innerHTML = `
        <div class="submenu-item" data-action="zoom-in">Zoom In (Ctrl+=)</div>
        <div class="submenu-item" data-action="zoom-out">Zoom Out (Ctrl+-)</div>
        <div class="submenu-item" data-action="reset-zoom">Reset Zoom</div>
      `;
      // Adicione listeners para ações do View se necessário
    }
  }
});