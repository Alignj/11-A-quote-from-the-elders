const newQuoteBtn = document.getElementById("new-quote");
const quoteAuthor = document.getElementById("author");
const quoteText = document.getElementById("text");

let quotes = [
  {
    author: "پائولو کوئلیو",
    text: "مهم این نیست که چقدر زندگی میکنیم , مهم این است که چگونه زندگی میکنیم",
  },
  {
    author: "پائولو کوئیلو",
    text: "تو فقط یکبار زندگی خواهی کرد.پس برای خودت زندگی کن, مهم نیست که دیگران چه فکری میکنند!",
  },
  {
    author: "جورج برنارد شاو",
    text: "گاهی آدم باید انقدر خوب باشد که ببخشد اما آنقدر احمق نباشد که دوباره اعتماد کند",
  },
  {
    author: "جورج برنارد شاو",
    text: "هیج عشق خالصانه ای وجود ندارد مگر عشق به غذا!",
  },
  {
    author: "فردریش نیچه",
    text: "عده ای در این جهان بهترین زندگی را میبرند و به ما وعده زندگی در جهانی دیگری را میدهند, ساده لوحانه نیست؟",
  },
  {
    author: "ارنست همینگوی",
    text: "نیازی نیست انسانها را امتحان کنید, صبر کنید خودشان امتحانشان را پس میدهند.",
  },
];

newQuoteBtn.addEventListener("click", printNewQuote);

function printNewQuote() {
  let random = Math.floor(Math.random() * quotes.length);
  quoteText.innerText = quotes[random].text;
  quoteAuthor.innerText = quotes[random].author;
}
