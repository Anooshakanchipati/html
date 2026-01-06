function fetchData(callback) {
  console.log("Fetching data...");
callback();
  // simulate delay
  setTimeout(function () {
    console.log("Data fetched successfully");
    // callback();
  }, 2000);
}
fetchData(function () {
  console.log("Now displaying data to the user");
});
