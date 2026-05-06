// async function hello() {
//     console.log("hello")
// }
// hello()

// function api() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("Weather Data")
//             resolve(200)
//         }, 2000)
//     })
// }

// async function getWeatherData() {
//     await api()
//     await api()
//     await api()
// }
// getWeatherData()

function getData(dataId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Data", dataId);
      resolve("Success");
    }, 2000);
  });
}

async function getAllData() {
  await getData(1);
  await getData(2);
  await getData(3);
}
getAllData();
