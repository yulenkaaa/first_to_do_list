class TodoApp {
  constructor() {
    this.input = document.querySelector('.input input');
    this.addButton = document.querySelector('.button button');
    this.span = document.querySelector('span');
    this.listBlock = document.querySelector('.list_block');
    this.resultBlock = document.querySelector('.result_block');

    this.count = 0;

    this.result();
    this.events();
  }

  result() {
    this.resultBlock.innerHTML = `
      <div class="result_text">Left (${this.count}) </div>
      <div class="delete_all">
        <button>Delete all</button>
      </div>
    `;
  }

  events() {
    this.addButton.addEventListener('click', (event) => {
      const newItem = document.createElement('div');
      newItem.classList.add('list_item');

      if (this.input.value === '') {
        this.span.textContent = `Field cannot be empty...`;
      } else {
        this.span.textContent = '';

        newItem.innerHTML = `
          <div class="list_text">${this.input.value}</div>
          <div class="list_button">
            <div class="complete">
              <button>Complete</button>
            </div>
            <div class="delete">
              <button>Delete</button>
            </div>
          </div>
        `;

        this.count++;
        this.listBlock.append(newItem);
        this.input.value = '';

        this.result();
      }
    });

    this.listBlock.addEventListener('click', (event) => {
      if (event.target.closest('.complete button')) {
        const button = event.target;
        const item = event.target.closest('.list_item');
        const text = item.querySelector('.list_text');

        text.style.textDecoration = 'line-through';
        button.disabled = true;
      }

      if (event.target.closest('.delete button')) {
        const item = event.target.closest('.list_item');
        item.remove();
        this.count--;
        this.result();
      }
    });

    this.resultBlock.addEventListener('click', (event) => {
      if (event.target.closest('.delete_all button')) {
        this.listBlock.innerHTML = '';
        this.count = 0;
        this.result();
      }
    });
  }
}

new TodoApp();