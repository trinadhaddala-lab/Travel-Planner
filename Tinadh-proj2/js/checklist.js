document.addEventListener('DOMContentLoaded', () => {
  const itemInput = document.getElementById('checklist-input');
  const addBtn = document.getElementById('add-item-btn');
  const listContainer = document.getElementById('checklist-items');
  const filterBtns = document.querySelectorAll('.filter-btn');

  if (addBtn) {
    let items = JSON.parse(localStorage.getItem('travelChecklist')) || [];
    let currentFilter = 'all';

    const saveItems = () => {
      localStorage.setItem('travelChecklist', JSON.stringify(items));
      renderItems();
    };

    const renderItems = () => {
      listContainer.innerHTML = '';
      
      const filteredItems = items.filter(item => {
        if (currentFilter === 'active') return !item.completed;
        if (currentFilter === 'completed') return item.completed;
        return true;
      });

      filteredItems.forEach((item, index) => {
        const li = document.createElement('li');
        if (item.completed) li.classList.add('completed');
        
        li.innerHTML = `
          <input type="checkbox" class="check-box" data-id="${item.id}" ${item.completed ? 'checked' : ''}>
          <span>${item.text}</span>
          <button class="del-btn" data-id="${item.id}"><i class="fas fa-trash"></i></button>
        `;
        listContainer.appendChild(li);
      });
    };

    addBtn.addEventListener('click', () => {
      const text = itemInput.value.trim();
      if (!text) return;
      
      items.push({
        id: Date.now(),
        text: text,
        completed: false
      });
      itemInput.value = '';
      saveItems();
    });

    listContainer.addEventListener('click', (e) => {
      if (e.target.closest('.del-btn')) {
        const id = parseInt(e.target.closest('.del-btn').getAttribute('data-id'));
        items = items.filter(item => item.id !== id);
        saveItems();
      }
      
      if (e.target.classList.contains('check-box')) {
        const id = parseInt(e.target.getAttribute('data-id'));
        const item = items.find(i => i.id === id);
        if (item) {
          item.completed = e.target.checked;
          saveItems();
        }
      }
    });

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-filter');
        renderItems();
      });
    });

    // Initial render
    renderItems();
  }
});
