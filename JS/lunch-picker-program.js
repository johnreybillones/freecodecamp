const lunches = []

const addLunchToEnd = (arr, str) => {
  arr.push(str)
  console.log(`${str} added to the end of the lunch menu.`)
  return arr
}

const addLunchToStart = (arr, str) => {
  arr.unshift(str)
  console.log(`${str} added to the start of the lunch menu.`)
  return arr
}

const removeLastLunch = (arr) => {
  if (arr.length > 0) {
    console.log(`${arr[arr.length - 1]} removed from the end of the lunch menu.`)
    arr.pop()
  } else {
    console.log("No lunches to remove.")
  }
  return arr
}

const removeFirstLunch = (arr) => {
  if (arr.length > 0) {
    console.log(`${arr[0]} removed from the start of the lunch menu.`)
    arr.shift()
  } else {
    console.log("No lunches to remove.")
  }
  return arr
}

const getRandomLunch = (arr) => {
  if (arr.length > 0) {
    let randElement = arr[Math.floor(Math.random() * arr.length)]
    console.log(`Randomly selected lunch: ${randElement}`)
  } else {
    console.log("No lunches available.")
  }
} 

const showLunchMenu = (arr) => {
  console.log(arr.length > 0 ? `Menu items: ${arr.join(", ")}` : "The menu is empty.");

}

addLunchToEnd(lunches, "Tacos")
showLunchMenu(lunches)