const colorItemOne = document.querySelector('.First'),
      colorItemTwo = document.querySelector('.Second'),
      colorItemThree = document.querySelector('.Third'),
      colorItemFour = document.querySelector('.Fours'),
      colorItemFives = document.querySelector('.Fives');
      
const colorOne = document.querySelector('.One'),
      colorTwo= document.querySelector('.Two'),
      colorThree = document.querySelector('.Three'),
      colorFour = document.querySelector('.Four'),
      colorFive = document.querySelector('.Five');

const Items = document.querySelectorAll('.blockItem')
const Body = document.querySelector('body')



// менялка для боксов
for (let i = 0; i < Items.length; i++) {
    const BlockItems = Items[i];
    console.log(BlockItems);
    colorItemOne.addEventListener('click', () => BlockItems.style.background = 'red')
    colorItemTwo.addEventListener('click', () => BlockItems.style.background = 'blue')
    colorItemThree.addEventListener('click', () => BlockItems.style.background = 'yellow')
    colorItemFour.addEventListener('click', () => BlockItems.style.background = 'purple')
    colorItemFives.addEventListener('click', () => BlockItems.style.background = 'white')
}




// менялка для фона
colorOne.addEventListener('click', () => Body.style.background = 'red')
colorTwo.addEventListener('click', () => Body.style.background = 'blue')
colorThree.addEventListener('click', () => Body.style.background = 'yellow')
colorFour.addEventListener('click', () => Body.style.background = 'purple')
colorFive.addEventListener('click', () => Body.style.background = 'white')




