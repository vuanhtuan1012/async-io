/**
 * @Author: VU Anh Tuan
 * @Date:   2026-08-02 09:43:02
 * @Last Modified by:   VU Anh Tuan
 * @Last Modified time: 2026-08-02 11:04:35
 */

const fetchUser = userId => new Promise(
  (resolve, reject) => {
    if (userId === 1) {
      resolve({
        id: 1,
        username: "John Doe",
        email: "john.doe@example.com"
      });
    } else if (userId === 2) {
      resolve({
        id: 2,
        username: "Sky Walker",
        email: "sky.walker@example.com"
      });
    } else if (userId === 3) {
      resolve({
        id: 3,
        username: "Nova Coder",
        email: "nova.coder@example.com"
      });
    } else {
      reject(Error(`Not found user with id=${userId}!`));
    }
  }
);


async function getUser(userId) {
  try {
    const user = await fetchUser(userId);
    console.log(user);
  } catch (error) {
    console.log(`${error.name}: ${error.message}`);
  }
}

getUser(1);
getUser(999);

async function sayHello() {
  return "Hello";
}
console.log(sayHello());

const greet = () => Promise.resolve("Hello");
console.log(greet());

async function getUserId1() {
  console.log("Start fetching user.");
  const user = await fetchUser(1);
  console.log(user);
  console.log("End fetching user.");
}
getUserId1();
console.log("Code outside async function.");