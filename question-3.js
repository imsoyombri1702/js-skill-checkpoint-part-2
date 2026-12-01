// เริ่มเขียนโค้ดตรงนี้
async function getUsers() {
  const response = await fetch(`https://jsonplaceholder.typicode.com/users`);
  const users = await response.json();
  return users;
}
// console.log(await getUsers());
async function getUserNames() {
  const users = await getUsers();
  
  const userNames = users
  .map(user => user.name)
  .filter(name => name.length > 17);
  return userNames;
}

const userNames = await getUserNames();
console.log(userNames);
