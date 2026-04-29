function helper() {
  let d = new Date();
  let time = d.toLocaleTimeString();
  console.log(time);
}

setInterval(helper, 1000);
