const incomeButton = document.querySelector('.button.toggle-income-option');
const expenseButton = document.querySelector('.button.toggle-expense-option');

const entrySpan = document.getElementById('entry-span');
const categorySelect = document.getElementById('category');
const defaultOption = document.getElementById("default-option")
const incomeOptions = document.querySelectorAll('.income-option');
const expenseOptions = document.querySelectorAll('.expense-option');


function showOptions(activeOptions, inactiveOptions) {
    if (activeOptions === incomeOptions) {
        entrySpan.innerText = "(Income) ";

        incomeButton.classList.replace('button-secondary', 'button-income-selected');
        expenseButton.classList.replace('button-expense-selected', 'button-secondary');
    } else if (activeOptions === expenseOptions) {
        entrySpan.innerText = "(Expense) ";
        
        expenseButton.classList.replace('button-secondary', 'button-expense-selected');
        incomeButton.classList.replace('button-income-selected', 'button-secondary');
    }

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


document.addEventListener("DOMContentLoaded", () => {
    incomeButton.addEventListener('click', () => showOptions(incomeOptions, expenseOptions));
    expenseButton.addEventListener('click', () => showOptions(expenseOptions, incomeOptions));
});