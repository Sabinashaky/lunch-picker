const lunches = [];
function addLunchToEnd(array, item){
  array.push(item);
 console.log(`${item} added to the end of the lunch menu.`);
 return array;
}
function addLunchToStart(array, item){
  array.unshift(item);
  console.log(`${item} added to the start of the lunch menu.`);
  return array;
}
function removeLastLunch(array){
  if (array.length == 0){
    console.log("No lunches to remove.");
  }
  else
  {
    let remove = array.pop();
    console.log(`${remove} removed from the end of the lunch menu.`);
  }
  return array;
}
function removeFirstLunch(array){
 if (array.length == 0){
  console.log("No lunches to remove.");
 }else{
  let remove = array.shift();
  console.log(`${remove} removed from the start of the lunch menu.`);
 
}
return array;
}
function getRandomLunch(array){
  if (array.length == 0){
    console.log("No lunches available.");
  }else
  {
    let randomIndex = Math.floor(Math.random() * array.length);
    console.log(`Randomly selected lunch: ${array[randomIndex]}`);
  }
}
function showLunchMenu(array){
  if(array.length == 0){
    console.log(`The menu is empty.`);
  }
  else
  { console.log(`Menu items: ${array.join(", ")}`);
  }
}