let bagItems;
onLoad();


function onLoad(){
    let begItemsStr = localStorage.getItem('bagItems');
    bagItems = begItemsStr ? JSON.parse(begItemsStr) :[];

    displayItemsOnHomePage();
    displayBagIcon();
}

function AddToBag(itemId){
 bagItems.push(itemId);
 localStorage.setItem('bagItems',JSON.stringify(bagItems));
 displayBagIcon();
}
    
function displayBagIcon() {
    let begItemConutElement = document.querySelector('.bag-item-count');
    if(bagItems.length > 0){
        begItemConutElement.style.visibility = 'visible';
      begItemConutElement.innerText = bagItems.length;
    }else{
        begItemConutElement.style.visibility = 'hidden';
    }
}
    
function displayItemsOnHomePage(){
    let itemsContainerElement= document.querySelector('.items-container');
    if( !itemsContainerElement ){
        return;
    }
    let innerHTML ='';
    items.forEach(item =>{
            innerHTML +=`<div class="item-container">
                    <img class="item-image" src="${item.image}" alt="item-image">
                    <div class="rating">
                        ${item.rating.stars} ⭐| ${item.rating.count}
                    </div>
                    <div class="company-name">${item.company}</div>
                    <div class="item-name">${item.item_name}</div>
                    <div class="price">
                        <span class="current-price">Rs${item.current_price}/span>
                        <span class="original-price">R${item.original_price}</span>
                        <span class="discount">(${item.discount_percentage} % OFF)</span>
                    </div>
                    <button class="btn-add-btn" onclick="AddToBag(${item.id})">Add to Bag</button>
                </div>`
    });
    
    itemsContainerElement.innerHTML=innerHTML;
} 
    
    
