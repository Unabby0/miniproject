// Source - https://stackoverflow.com/a/15839451
// Posted by Parthik Gosar, modified by community. See post 'Timeline' for change history
// Retrieved 2026-12-02, License - CC BY-SA 3.0

const incomeRadio = document.querySelector('.income-radio');
const expenseRadio = document.querySelector('.expense-radio');

const categorySelect = document.getElementById('category');
const defaultOption = document.getElementById('default-option')
const incomeOptions = document.querySelectorAll('.income-option');
const expenseOptions = document.querySelectorAll('.expense-option');

const entrySpan = document.getElementById('entry-span');

function showOptions(activeOptions, inactiveOptions) {
    activeOptions.forEach(option => {
        option.hidden = false;
        option.disabled = false;    
    });

    inactiveOptions.forEach(option => {
        option.hidden = true;
        option.disabled = true;    
    });

    // Reset selection to the first available option in the active group
    categorySelect.value = defaultOption.value;
}

function incomeRadioClickHandler() {
    entrySpan.innerText = "(Income)" + " ";
    showOptions(incomeOptions, expenseOptions);
}

function expenseRadioClickHandler() {
    entrySpan.innerText = "(Expense)" + " ";
    showOptions(expenseOptions, incomeOptions);
}

document.addEventListener("DOMContentLoaded", () => {
    incomeRadio.addEventListener('click', incomeRadioClickHandler)
    expenseRadio.addEventListener('click', expenseRadioClickHandler);
});