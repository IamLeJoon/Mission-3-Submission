//====================
//0. General Links
//====================
import { User } from './user.js';
document.getElementById('calc-btn').addEventListener('click', calculate);

//====================
//1. Greeting Message
//====================
const firstestName = prompt("Give me your first name:");
const lastestName = prompt("Give me your last name:");
const person = new User(firstestName, lastestName);

const greeting = document.getElementById("greeting");
greeting.textContent = `Welcome, ${person.fullname}!`;

//=====================
//2. Calculate Balance
//=====================

const expenses = ["food", "rent", "others", "saving"];

//=============
//2a. Donut Yum
//=============
const ctx = document.getElementById('expenseChart').getContext('2d'); 
const labels = ['Food', 'Rent', 'Others', 'Saving']; 
const initialData = expenses.map(() => 0);
const myDonutChart = new Chart(ctx, {
  type: 'doughnut',
  data: {
    labels,
    datasets: [{
      data: initialData,
      backgroundColor: ['#84bb6517', '#84bb6549', '#84bb658f', '#84bb65d5'],
      borderColor: 'transparent',
    }]
  },
 options: {
  cutout: '75%',
  plugins: {
    legend: {
      position: 'right',
      labels: {
        boxWidth: 20,
        padding: 15,
      }
    },
    tooltip: {
      callbacks: {
        label: function(context) {
          const data = context.dataset.data;
          const total = data.reduce((a, b) => a + b, 0);
          const value = context.parsed;
          const percent = total ? ((value / total) * 100).toFixed(2) : 0;
          return `${context.label}: ${percent}%`;
        }
      }
    }
  }
}
});

//===================================
//2b. Calculate | Mission 3: C8: L17
//===================================

async function calculate() {
  const salary = Number(document.getElementById("salary").value) || 0;

//2a. Donut Yum Array
  const amounts = [];
  for (let i = 0; i < expenses.length; i++) {
  const val = Number(document.getElementById(expenses[i]).value) || 0;
  amounts.push(val);
  }
  let total = amounts.reduce((a, b) => a + b, 0);

myDonutChart.data.datasets[0].data = amounts;
myDonutChart.update();

const balance = salary - total;

//================================================
//2b. i. Currency Conversion | Mission 3: C5: L20
//================================================
  const fromCurrency = 'myr';
  const selectElement = document.getElementById('currencyConverter');
  const toCurrency = selectElement.value;
  const currencySymbol = toCurrency.toUpperCase();
  
  let convertedAmount = 0;
  try {
    const response = await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api/v1/currencies/${fromCurrency}.json`);
    const data = await response.json();

    const conversionRate = data[fromCurrency][toCurrency];
    convertedAmount = balance * conversionRate;
  } catch (err) {
    console.error('Currency conversion failed', err);
  }
//2b. Currency Conversion End
  const result = document.getElementById("result");
  result.textContent = `Extra Moolah for Drip : RM${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} 
  | ${currencySymbol}$${convertedAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  result.style.backgroundColor = balance >= 0 ? "#d4edda" : "#f8d7da";
  result.style.color = balance >= 0 ? "#155724" : "#721c24";
}
//=================================
//3. News Bar | Mission 3: C8: L15
//=================================
  fetch('https://newsdata.io/api/2/crypto?apikey=pub_c939e5ed977d4d2abaa853a950061ade&q=Malaysia&coin=btc')
    .then(res => res.json())
    .then(res => {
      const newsContainer = document.querySelector('.news');
      let index = 0;
      const results = res.results;

      newsContainer.textContent = results[index].title;
  
      setInterval(() => {
        index = (index + 1) % results.length;
        newsContainer.textContent = results[index].title;
      }, 7500);
    });